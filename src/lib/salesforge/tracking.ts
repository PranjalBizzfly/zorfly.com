import type { Context } from "./sender";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Page and UTM values the browser passes along (salesforgeTracking() in the layout). Only known keys are kept. */
export function readTracking(v: unknown): Context {
  const t = v && typeof v === "object" ? (v as Record<string, unknown>) : {};
  const page = t.page && typeof t.page === "object" ? (t.page as Record<string, unknown>) : {};
  const utm = t.utm && typeof t.utm === "object" ? (t.utm as Record<string, unknown>) : {};
  const out: Context = { page: { url: str(page.url, 2000), title: str(page.title, 200) }, utm: {} };
  for (const k of ["source", "medium", "campaign", "term", "content"] as const) {
    const s = str(utm[k], 200);
    if (s) out.utm![k] = s;
  }
  return out;
}
