import { DatabaseSync } from "node:sqlite";
import { createCipheriv, createDecipheriv, createHash, randomBytes, randomUUID } from "node:crypto";
import path from "node:path";
import fs from "node:fs";

export type UndeliveredRecord = {
  id: string;
  formId: string;
  listener: string | null;
  status: number | null;
  webhookId: string;
  body: Record<string, unknown>;
  createdAt: string;
};

export type Store = ReturnType<typeof openStore>;

const SCHEMA = `
CREATE TABLE IF NOT EXISTS sf_settings (
  key        TEXT PRIMARY KEY,
  value      TEXT NOT NULL,
  encrypted  INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sf_undelivered (
  id         TEXT PRIMARY KEY,
  form_id    TEXT NOT NULL,
  listener   TEXT,
  status     INTEGER,
  webhook_id TEXT NOT NULL,
  body       TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sf_undelivered ON sf_undelivered (created_at DESC);
`;

/** Key material for encrypting secrets at rest. Prefer a dedicated key; fall back to the admin session secret. */
function keyFrom(env: NodeJS.ProcessEnv): Buffer | null {
  const material = env.SALESFORGE_ENCRYPTION_KEY || env.AMA_SESSION_SECRET || env.AMA_ADMIN_PASSWORD;
  return material ? createHash("sha256").update(`salesforge-settings:${material}`).digest() : null;
}

export function openStore(file: string, env: NodeJS.ProcessEnv = process.env) {
  if (file !== ":memory:") fs.mkdirSync(path.dirname(file), { recursive: true });
  const d = new DatabaseSync(file);
  d.exec("PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;");
  d.exec(SCHEMA);
  const now = () => new Date().toISOString();

  function encrypt(plain: string): string {
    const key = keyFrom(env);
    if (!key) throw new Error("Set SALESFORGE_ENCRYPTION_KEY (or AMA_SESSION_SECRET) on the server before saving secrets.");
    const iv = randomBytes(12);
    const c = createCipheriv("aes-256-gcm", key, iv);
    const ct = Buffer.concat([c.update(plain, "utf8"), c.final()]);
    return ["v1", iv.toString("base64"), c.getAuthTag().toString("base64"), ct.toString("base64")].join(":");
  }
  function decrypt(stored: string): string | null {
    const key = keyFrom(env);
    const [v, iv, tag, ct] = stored.split(":");
    if (!key || v !== "v1" || !iv || !tag || !ct) return null;
    try {
      const x = createDecipheriv("aes-256-gcm", key, Buffer.from(iv, "base64"));
      x.setAuthTag(Buffer.from(tag, "base64"));
      return Buffer.concat([x.update(Buffer.from(ct, "base64")), x.final()]).toString("utf8");
    } catch {
      return null; // wrong key or tampered value: behave as "not saved"
    }
  }

  return {
    /** All saved settings, secrets decrypted. */
    all(): Record<string, string> {
      const out: Record<string, string> = {};
      for (const r of d.prepare("SELECT key, value, encrypted FROM sf_settings").all() as { key: string; value: string; encrypted: number }[]) {
        const v = r.encrypted ? decrypt(r.value) : r.value;
        if (v) out[r.key] = v;
      }
      return out;
    },
    /** The stored (possibly encrypted) value exactly as it sits in the database. */
    raw(key: string): string | undefined {
      return (d.prepare("SELECT value FROM sf_settings WHERE key = ?").get(key) as { value: string } | undefined)?.value;
    },
    set(key: string, value: string, secret = false) {
      d.prepare(
        "INSERT INTO sf_settings (key, value, encrypted, updated_at) VALUES (?, ?, ?, ?) " +
          "ON CONFLICT(key) DO UPDATE SET value = excluded.value, encrypted = excluded.encrypted, updated_at = excluded.updated_at",
      ).run(key, secret ? encrypt(value) : value, secret ? 1 : 0, now());
    },
    del(key: string) {
      d.prepare("DELETE FROM sf_settings WHERE key = ?").run(key);
    },
    addUndelivered(r: Omit<UndeliveredRecord, "id" | "createdAt">): string {
      const id = randomUUID();
      d.prepare("INSERT INTO sf_undelivered (id, form_id, listener, status, webhook_id, body, created_at) VALUES (?,?,?,?,?,?,?)").run(
        id, r.formId, r.listener, r.status, r.webhookId, JSON.stringify(r.body), now(),
      );
      return id;
    },
    listUndelivered(): UndeliveredRecord[] {
      return (d.prepare("SELECT * FROM sf_undelivered ORDER BY created_at DESC LIMIT 500").all() as Record<string, unknown>[]).map(toRec);
    },
    getUndelivered(id: string): UndeliveredRecord | null {
      const r = d.prepare("SELECT * FROM sf_undelivered WHERE id = ?").get(id) as Record<string, unknown> | undefined;
      return r ? toRec(r) : null;
    },
    removeUndelivered(id: string) {
      d.prepare("DELETE FROM sf_undelivered WHERE id = ?").run(id);
    },
  };
}

function toRec(r: Record<string, unknown>): UndeliveredRecord {
  return {
    id: r.id as string,
    formId: r.form_id as string,
    listener: (r.listener as string) ?? null,
    status: (r.status as number) ?? null,
    webhookId: r.webhook_id as string,
    body: JSON.parse(r.body as string),
    createdAt: r.created_at as string,
  };
}

const g = globalThis as unknown as { __sfStore?: Store };
/** The site's shared store (a SQLite file next to the AMA database). */
export function defaultStore(): Store {
  if (!g.__sfStore) {
    g.__sfStore = openStore(process.env.SALESFORGE_DB_PATH || path.join(process.cwd(), "data", "salesforge.sqlite"));
  }
  return g.__sfStore;
}
