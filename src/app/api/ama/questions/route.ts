import { NextResponse } from "next/server";
import { listPublished, submitQuestion } from "@/lib/ama/db";
import { clientIp, rateLimit, sameOrigin } from "@/lib/ama/security";
import { cleanText, validateSubmission, type Category } from "@/lib/ama/types";

const noStore = { "Cache-Control": "no-store" };
const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  NextResponse.json(body, { status, headers: { ...noStore, ...headers } });

/** Public: published questions only. Private columns are never selected (see listPublished). */
export async function GET(req: Request) {
  const ip = clientIp(req);
  if (rateLimit(`ama:read:${ip}`, 120, 60_000)) return json({ error: "Too many requests." }, 429);
  const p = new URL(req.url).searchParams;
  const num = (k: string) => {
    const n = Number(p.get(k));
    return Number.isFinite(n) ? Math.trunc(n) : undefined;
  };
  return json(listPublished({ q: p.get("q") ?? "", category: p.get("category") ?? "", page: num("page"), limit: num("limit") }));
}

/** Public: submit a question. It is stored as Pending Review and is never published automatically. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: "Invalid request." }, 403);
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return json({ error: "Invalid request." }, 415);

  const ip = clientIp(req);
  // Loose limit on every attempt (including invalid ones) to blunt scripted abuse.
  const tooMany = (wait: number) =>
    json({ error: "You have submitted several questions recently. Please try again a little later." }, 429, { "Retry-After": String(wait) });
  const attempts = rateLimit(`ama:attempt:${ip}`, 40, 10 * 60_000);
  if (attempts) return tooMany(attempts);

  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }
  if (raw.length > 10_000) return json({ error: "Your submission is too large." }, 413);
  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  // Honeypot: report success so bots learn nothing, store nothing.
  if (typeof body.website === "string" && body.website.trim()) return json({ ok: true });

  const { ok, errors } = validateSubmission(body);
  if (!ok) return json({ error: "Please fix the highlighted fields.", fields: errors }, 422);

  // Strict limit applies only to well-formed submissions, so a typo never uses up a visitor's allowance.
  const wait = rateLimit(`ama:submit:${ip}`, 3, 10 * 60_000) || rateLimit(`ama:submit-day:${ip}`, 15, 24 * 3600_000);
  if (wait) return tooMany(wait);

  try {
    submitQuestion({
      question: cleanText(body.question, true),
      category: body.category as Category,
      anonymous: body.anonymous === true,
      name: cleanText(body.name),
      email: cleanText(body.email),
    });
  } catch (e) {
    console.error("AMA submit failed", e);
    return json({ error: "We could not save your question right now. Please try again." }, 500);
  }
  // Duplicates also report success: the visitor's question is already on file.
  return json({ ok: true }, 201);
}
