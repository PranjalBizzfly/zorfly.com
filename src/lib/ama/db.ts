import { DatabaseSync } from "node:sqlite";
import { randomUUID } from "node:crypto";
import path from "node:path";
import fs from "node:fs";
import {
  CATEGORIES, LIMITS, STATUSES, cleanText,
  type AdminQuestion, type Category, type PublicQA, type Status,
} from "./types";
import { contentHash } from "./security";

const SCHEMA = `
CREATE TABLE IF NOT EXISTS ama_questions (
  id           TEXT PRIMARY KEY,
  question     TEXT NOT NULL,
  name         TEXT,
  email        TEXT,
  is_anonymous INTEGER NOT NULL DEFAULT 0,
  show_name    INTEGER NOT NULL DEFAULT 0,
  category     TEXT NOT NULL,
  answer       TEXT NOT NULL DEFAULT '',
  status       TEXT NOT NULL DEFAULT 'pending'
               CHECK (status IN ('pending','shortlisted','approved','answered','published','rejected','archived')),
  shortlisted  INTEGER NOT NULL DEFAULT 0,
  published    INTEGER NOT NULL DEFAULT 0,
  published_at TEXT,
  content_hash TEXT NOT NULL,
  admin_id     TEXT,
  created_at   TEXT NOT NULL,
  updated_at   TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ama_status      ON ama_questions (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ama_published   ON ama_questions (published, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_ama_category    ON ama_questions (category, published, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_ama_shortlisted ON ama_questions (shortlisted, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ama_hash        ON ama_questions (content_hash, created_at);
`;

const g = globalThis as unknown as { __amaDb?: DatabaseSync };
function db(): DatabaseSync {
  if (!g.__amaDb) {
    const file = process.env.AMA_DB_PATH || path.join(process.cwd(), "data", "ama.sqlite");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const d = new DatabaseSync(file);
    d.exec("PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;");
    d.exec(SCHEMA);
    g.__amaDb = d;
  }
  return g.__amaDb;
}

type Row = Record<string, unknown>;
const now = () => new Date().toISOString();
const like = (s: string) => `%${s.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;

function toAdmin(r: Row): AdminQuestion {
  return {
    id: r.id as string,
    question: r.question as string,
    name: (r.name as string) ?? null,
    email: (r.email as string) ?? null,
    isAnonymous: r.is_anonymous === 1,
    showName: r.show_name === 1,
    category: r.category as Category,
    answer: r.answer as string,
    status: r.status as Status,
    shortlisted: r.shortlisted === 1,
    published: r.published === 1,
    publishedAt: (r.published_at as string) ?? null,
    createdAt: r.created_at as string,
    updatedAt: r.updated_at as string,
    adminId: (r.admin_id as string) ?? null,
  };
}

/* ---------------- Public ---------------- */

/** Explicit column list: private columns (email, status, admin, anonymous names) are never selected for the public. */
const PUBLIC_SELECT =
  "id, question, answer, category, published_at, CASE WHEN is_anonymous = 0 AND show_name = 1 AND name IS NOT NULL AND name <> '' THEN name ELSE 'Anonymous' END AS author";
const PUBLIC_WHERE = "published = 1 AND status = 'published' AND answer <> ''";

export function listPublished(opts: { q?: string; category?: string; page?: number; limit?: number }) {
  const limit = Math.min(Math.max(opts.limit ?? 10, 1), 20);
  const page = Math.max(opts.page ?? 1, 1);
  const where = [PUBLIC_WHERE];
  const params: (string | number)[] = [];
  if (opts.category && CATEGORIES.includes(opts.category as Category)) {
    where.push("category = ?");
    params.push(opts.category);
  }
  const q = cleanText(opts.q).slice(0, 100);
  if (q) {
    where.push("(question LIKE ? ESCAPE '\\' OR answer LIKE ? ESCAPE '\\')");
    params.push(like(q), like(q));
  }
  const w = where.join(" AND ");
  const total = (db().prepare(`SELECT COUNT(*) AS n FROM ama_questions WHERE ${w}`).get(...params) as { n: number }).n;
  const rows = db()
    .prepare(`SELECT ${PUBLIC_SELECT} FROM ama_questions WHERE ${w} ORDER BY published_at DESC, id LIMIT ? OFFSET ?`)
    .all(...params, limit, (page - 1) * limit) as Row[];
  const items: PublicQA[] = rows.map((r) => ({
    id: r.id as string,
    question: r.question as string,
    answer: r.answer as string,
    category: r.category as Category,
    publishedAt: r.published_at as string,
    author: r.author as string,
  }));
  return { items, total, page, limit, hasMore: page * limit < total };
}

export type Submission = { question: string; category: Category; anonymous: boolean; name?: string; email?: string };

/** Stores a question as Pending Review. Anonymous submissions discard name and email entirely. */
export function submitQuestion(s: Submission): { duplicate: boolean } {
  const question = cleanText(s.question, true);
  const hash = contentHash(`${s.category}|${question}`);
  const dup = db()
    .prepare("SELECT 1 FROM ama_questions WHERE content_hash = ? AND created_at > ? LIMIT 1")
    .get(hash, new Date(Date.now() - 24 * 3600_000).toISOString());
  if (dup) return { duplicate: true };
  const t = now();
  db()
    .prepare(
      `INSERT INTO ama_questions (id, question, name, email, is_anonymous, category, content_hash, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      randomUUID(),
      question,
      s.anonymous ? null : cleanText(s.name).slice(0, LIMITS.name) || null,
      s.anonymous ? null : cleanText(s.email).slice(0, LIMITS.email) || null,
      s.anonymous ? 1 : 0,
      s.category,
      hash,
      t,
      t,
    );
  return { duplicate: false };
}

/* ---------------- Admin ---------------- */

export type AdminFilter = {
  q?: string; category?: string; status?: string; shortlisted?: boolean;
  sort?: "asc" | "desc"; page?: number; limit?: number;
};

export function adminList(f: AdminFilter) {
  const limit = Math.min(Math.max(f.limit ?? 25, 1), 100);
  const page = Math.max(f.page ?? 1, 1);
  const where: string[] = ["1=1"];
  const params: (string | number)[] = [];
  if (f.category && CATEGORIES.includes(f.category as Category)) { where.push("category = ?"); params.push(f.category); }
  if (f.status && (STATUSES as readonly string[]).includes(f.status)) { where.push("status = ?"); params.push(f.status); }
  if (f.shortlisted) where.push("shortlisted = 1");
  const q = cleanText(f.q).slice(0, 100);
  if (q) {
    where.push("(question LIKE ? ESCAPE '\\' OR answer LIKE ? ESCAPE '\\' OR name LIKE ? ESCAPE '\\' OR email LIKE ? ESCAPE '\\')");
    params.push(like(q), like(q), like(q), like(q));
  }
  const w = where.join(" AND ");
  const total = (db().prepare(`SELECT COUNT(*) AS n FROM ama_questions WHERE ${w}`).get(...params) as { n: number }).n;
  const rows = db()
    .prepare(`SELECT * FROM ama_questions WHERE ${w} ORDER BY created_at ${f.sort === "asc" ? "ASC" : "DESC"}, id LIMIT ? OFFSET ?`)
    .all(...params, limit, (page - 1) * limit) as Row[];
  const counts: Record<string, number> = { all: 0, shortlistedFlag: 0 };
  for (const r of db().prepare("SELECT status, COUNT(*) AS n FROM ama_questions GROUP BY status").all() as Row[]) {
    counts[r.status as string] = r.n as number;
    counts.all += r.n as number;
  }
  counts.shortlistedFlag = (db().prepare("SELECT COUNT(*) AS n FROM ama_questions WHERE shortlisted = 1").get() as { n: number }).n;
  return { items: rows.map(toAdmin), total, page, limit, hasMore: page * limit < total, counts };
}

export function adminGet(id: string): AdminQuestion | null {
  const r = db().prepare("SELECT * FROM ama_questions WHERE id = ?").get(id) as Row | undefined;
  return r ? toAdmin(r) : null;
}

export type Action =
  | { action: "status"; status: Status }
  | { action: "shortlist" }
  | { action: "unshortlist" }
  | { action: "save_answer"; answer: string; markAnswered?: boolean }
  | { action: "publish" }
  | { action: "unpublish" }
  | { action: "set_category"; category: Category }
  | { action: "show_name"; value: boolean };

export class AmaError extends Error {
  constructor(message: string, public code = 409) {
    super(message);
  }
}

/** Applies one workflow action. Enforces the status rules server-side. Throws AmaError on a rule violation. */
export function applyAction(id: string, a: Action, admin: string): AdminQuestion {
  const cur = adminGet(id);
  if (!cur) throw new AmaError("Question not found.", 404);
  const next = { ...cur };
  const hasAnswer = (s: string) => s.trim().length > 0;
  const setStatus = (to: Status) => {
    if (to === cur.status) return;
    if (cur.published && to !== "answered" && to !== "archived")
      throw new AmaError("Unpublish this question before changing its status.");
    if (to === "published") {
      if (cur.status !== "approved" && cur.status !== "answered") throw new AmaError("Approve the question before publishing it.");
      if (!hasAnswer(cur.answer)) throw new AmaError("Write an answer before publishing.");
      next.published = true;
      next.publishedAt = now();
    } else {
      next.published = false;
      next.publishedAt = null;
    }
    if (to === "answered" && !hasAnswer(cur.answer)) throw new AmaError("Write an answer before marking it answered.");
    if (to === "shortlisted") next.shortlisted = true;
    next.status = to;
  };

  switch (a.action) {
    case "status":
      if (!STATUSES.includes(a.status)) throw new AmaError("Unknown status.", 400);
      setStatus(a.status);
      break;
    case "shortlist":
      next.shortlisted = true;
      if (cur.status === "pending") next.status = "shortlisted";
      break;
    case "unshortlist":
      next.shortlisted = false;
      if (cur.status === "shortlisted") next.status = "pending";
      break;
    case "save_answer": {
      if (cur.published) throw new AmaError("Unpublish this question before editing its answer.");
      const text = cleanText(a.answer, true);
      if (text.length > LIMITS.answer) throw new AmaError(`The answer must be ${LIMITS.answer} characters or fewer.`, 400);
      next.answer = text;
      if (a.markAnswered) {
        if (cur.status === "rejected" || cur.status === "archived") throw new AmaError("Restore this question before answering it.");
        if (!hasAnswer(text)) throw new AmaError("Write an answer before marking it answered.", 400);
        next.status = "answered";
      }
      break;
    }
    case "publish":
      setStatus("published");
      break;
    case "unpublish":
      if (!cur.published) throw new AmaError("This question is not published.");
      setStatus("answered");
      break;
    case "set_category":
      if (!CATEGORIES.includes(a.category)) throw new AmaError("Unknown category.", 400);
      next.category = a.category;
      break;
    case "show_name":
      if (a.value && (cur.isAnonymous || !cur.name)) throw new AmaError("This submitter asked to stay anonymous or gave no name.");
      next.showName = a.value;
      break;
  }

  db()
    .prepare(
      `UPDATE ama_questions SET answer=?, category=?, status=?, shortlisted=?, published=?, published_at=?, show_name=?, admin_id=?, updated_at=?
       WHERE id=?`,
    )
    .run(
      next.answer, next.category, next.status, next.shortlisted ? 1 : 0, next.published ? 1 : 0,
      next.publishedAt, next.showName ? 1 : 0, admin, now(), id,
    );
  return adminGet(id)!;
}

export function deleteQuestion(id: string): boolean {
  return Number(db().prepare("DELETE FROM ama_questions WHERE id = ?").run(id).changes) > 0;
}

export type BulkAction =
  | { action: "shortlist" } | { action: "unshortlist" } | { action: "status"; status: Status } | { action: "delete" };

/** Best-effort bulk operation; returns how many succeeded and which ids failed with why. */
export function bulk(ids: string[], a: BulkAction, admin: string) {
  let done = 0;
  const failed: { id: string; error: string }[] = [];
  for (const id of ids) {
    try {
      if (a.action === "delete") {
        if (!deleteQuestion(id)) throw new AmaError("Not found.", 404);
      } else if (a.action === "status") {
        if (a.status === "published") throw new AmaError("Publish questions one at a time after previewing them.", 400);
        applyAction(id, a, admin);
      } else {
        applyAction(id, a, admin);
      }
      done++;
    } catch (e) {
      failed.push({ id, error: e instanceof AmaError ? e.message : "Failed." });
    }
  }
  return { done, failed };
}
