import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/* ---------- In-memory sliding-window rate limiter (per server instance) ---------- */
const buckets = new Map<string, number[]>();
let lastSweep = 0;

/** Returns seconds to wait if over the limit, otherwise 0 (and records the hit). */
export function rateLimit(key: string, limit: number, windowMs: number): number {
  const now = Date.now();
  if (now - lastSweep > 60_000) {
    lastSweep = now;
    for (const [k, v] of buckets) if (!v.length || now - v[v.length - 1] > 24 * 3600_000) buckets.delete(k);
  }
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    return Math.max(1, Math.ceil((windowMs - (now - hits[0])) / 1000));
  }
  hits.push(now);
  buckets.set(key, hits);
  return 0;
}

export function clientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return xff || req.headers.get("x-real-ip") || "unknown";
}

/** Reject cross-site browser requests: if an Origin header is sent it must match the Host. */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

/* ---------- Admin session (signed, httpOnly cookie) ---------- */
export const ADMIN_COOKIE = "ama_admin";
const SESSION_MS = 8 * 3600_000;
export const SESSION_MAX_AGE = SESSION_MS / 1000;

const password = () => process.env.AMA_ADMIN_PASSWORD ?? "";
export const adminConfigured = () => password().length >= 12;
export const adminId = () => (process.env.AMA_ADMIN_USER ?? "admin").slice(0, 60);
const secret = () =>
  process.env.AMA_SESSION_SECRET || createHash("sha256").update(`ama-session:${password()}`).digest("hex");
const mac = (data: string) => createHmac("sha256", secret()).update(data).digest("base64url");

const digest = (s: string) => createHash("sha256").update(s).digest();
export function checkPassword(candidate: string): boolean {
  if (!adminConfigured()) return false;
  return timingSafeEqual(digest(candidate), digest(password()));
}

export function createSession(): string {
  const body = Buffer.from(JSON.stringify({ u: adminId(), exp: Date.now() + SESSION_MS })).toString("base64url");
  return `${body}.${mac(body)}`;
}

/** Returns the admin id if the cookie value is a valid, unexpired session; otherwise null. */
export function verifySession(value: string | undefined | null): string | null {
  if (!value || !adminConfigured()) return null;
  const [body, sig] = value.split(".");
  if (!body || !sig) return null;
  const expected = mac(body);
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const { u, exp } = JSON.parse(Buffer.from(body, "base64url").toString()) as { u: string; exp: number };
    return typeof exp === "number" && exp > Date.now() && typeof u === "string" ? u : null;
  } catch {
    return null;
  }
}

export function adminFromRequest(req: Request): string | null {
  const m = /(?:^|;\s*)ama_admin=([^;]+)/.exec(req.headers.get("cookie") ?? "");
  return verifySession(m ? decodeURIComponent(m[1]) : null);
}

export const contentHash = (s: string) => createHash("sha256").update(s.toLowerCase().replace(/\s+/g, " ")).digest("hex");
