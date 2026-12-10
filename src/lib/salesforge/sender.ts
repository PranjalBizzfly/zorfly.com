import { randomUUID } from "node:crypto";
import { Webhook } from "standardwebhooks";
import { SALESFORGE_FORMS, type FormEntry } from "./forms";
import { getSalesforgeSettings, type Settings } from "./settings";
import { defaultStore, type Store } from "./store";

/*
 * Sends one lead to a Salesforge inbound webhook (see the Salesforge contract in the project notes).
 *
 * LIMITS, read before relying on this:
 *  - Retries (1 s, 5 s, 30 s) are held in memory. They are lost on a restart or deploy, and on a
 *    serverless host the whole retry window (~36 s plus up to 10 s per try) can be longer than the
 *    function's time limit. The contact route sets maxDuration; use a queue if you need more.
 *  - A lead that ends NOT delivered is saved to the settings database (listed on the Salesforge
 *    settings page with a Resend button). Only when that save fails is it logged as ONE line
 *    "Salesforge lead NOT delivered {json}", which holds the visitor's personal data: keep log
 *    access restricted. The body of a delivered lead is never logged.
 */

export type Context = {
  page?: { url?: string; title?: string };
  utm?: Partial<Record<"source" | "medium" | "campaign" | "term" | "content", string>>;
};
export type Logger = Pick<Console, "info" | "warn" | "error">;
export type SendOptions = {
  retries?: number;
  timeoutMs?: number;
  delaysMs?: number[];
  fetch?: typeof fetch;
  /** Settings reader result or a function returning it. Default: the one reader (saved value, else env var). */
  settings?: Settings | (() => Settings);
  env?: NodeJS.ProcessEnv;
  logger?: Logger;
  /** Where undelivered leads are kept. `null` = no database: log the full line instead. */
  store?: Store | null;
  /** Do not save/log an undelivered lead (test sends, resends). */
  keepOnFailure?: boolean;
  warned?: Set<string>;
};
export type SendResult = {
  delivered: boolean;
  status: number | null;
  body: string;
  webhookId: string;
  formId: string;
  listener: string | null;
  fallback: boolean;
  /** True when nothing was attempted on purpose (form switched off, unknown form). */
  skipped?: boolean;
};
export type Payload = Record<string, unknown>;

const LEAD_KEYS = new Set([
  "name", "first_name", "last_name", "phone", "email", "city", "state", "pincode", "language", "notes",
  "product", "external_id", "form", "page", "utm",
]);
const SECRET_NAME = /pass(word)?|card|cvv|otp|token|secret|upload|file/i;
const UTM_KEYS = ["source", "medium", "campaign", "term", "content"] as const;
const processWarned = new Set<string>();

const clip = (v: unknown, max = 200): string => {
  const s = typeof v === "string" ? v : typeof v === "number" ? String(v) : "";
  return s.trim().slice(0, max);
};

/** International form when possible. See the phone rules in the contract. */
export function normalizePhone(raw: string, defaultCountryCode?: string): string {
  const p = raw.replace(/[\s\-.()]/g, "");
  if (!p) return "";
  if (p.startsWith("+")) return p;
  if (p.startsWith("00")) return `+${p.slice(2)}`;
  const code = (defaultCountryCode ?? "").replace(/\D/g, "");
  if (!code) return p;
  const rest = p.startsWith("0") ? p.slice(1) : p;
  return rest.startsWith(code) && rest.length - code.length >= 8 ? `+${rest}` : `+${code}${rest}`;
}

export function buildPayload(
  formId: string,
  entry: FormEntry,
  submitted: Record<string, unknown>,
  context: Context,
  countryCode?: string,
  externalId: string = randomUUID(),
): Payload {
  const out: Payload = {};
  const put = (k: string, v: string) => { if (v) out[k] = v; };
  for (const [leadKey, theirs] of Object.entries(entry.fields)) {
    const raw = submitted[theirs as string];
    if (leadKey === "notes") put("notes", clip(raw, 4000));
    else if (leadKey === "phone") put("phone", normalizePhone(clip(raw, 40), countryCode));
    else put(leadKey, clip(raw));
  }
  const p = entry.product;
  if (p) {
    if ("fixed" in p) put("product", p.fixed);
    else if ("field" in p) put("product", clip(submitted[p.field]));
    else put("product", clip(context.page?.title));
  }
  out.external_id = externalId;
  out.form = { id: formId, name: entry.name };
  const url = clip(context.page?.url, 2000);
  const title = clip(context.page?.title);
  if (url || title) out.page = { ...(url && { url }), ...(title && { title }) };
  const utm: Record<string, string> = {};
  for (const k of UTM_KEYS) { const v = clip(context.utm?.[k]); if (v) utm[k] = v; }
  if (Object.keys(utm).length) out.utm = utm;
  for (const name of entry.extras ?? []) {
    if (SECRET_NAME.test(name)) continue;
    const v = clip(submitted[name]);
    if (!v) continue;
    out[LEAD_KEYS.has(name) ? `form_${name}` : name] = v;
  }
  return out;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const isRetry = (s: number) => s === 408 || s === 429 || s >= 500;

function pickListener(formId: string, entry: FormEntry | undefined, settings: Settings, warn: (key: string, msg: string) => void) {
  const override = settings.forms[formId]?.route;
  const route = (override !== undefined ? override : entry?.route?.toUpperCase()) ?? null;
  if (route && settings.listeners[route]?.url) return { name: route, l: settings.listeners[route], fallback: false };
  if (settings.listeners.default?.url) {
    if (route) warn(`route:${route}`, `Salesforge: route ${route} has no URL, using the default listener.`);
    return { name: "default", l: settings.listeners.default, fallback: !!route };
  }
  warn("none", "Salesforge: no listener URL is set; leads are not being delivered.");
  return { name: null, l: null, fallback: !!route };
}

/** Deliver a ready payload (new lead or a stored one for resend). Never throws. */
export async function deliverPayload(formId: string, payload: Payload, options: SendOptions = {}): Promise<SendResult> {
  const externalId = String(payload.external_id ?? "");
  const webhookId = `lead_${externalId}`;
  const log = options.logger ?? console;
  const warned = options.warned ?? processWarned;
  const warn = (key: string, msg: string) => { if (!warned.has(key)) { warned.add(key); log.warn(msg); } };
  const result: SendResult = { delivered: false, status: null, body: "", webhookId, formId, listener: null, fallback: false };
  try {
    const settings = typeof options.settings === "function" ? options.settings() : options.settings ?? getSalesforgeSettings({ env: options.env, store: options.store });
    const chosen = pickListener(formId, SALESFORGE_FORMS[formId], settings, warn);
    result.listener = chosen.name;
    result.fallback = chosen.fallback;
    if (chosen.l?.url) {
      const body = JSON.stringify(payload);
      const { url, secret, token } = chosen.l;
      const wh = secret ? new Webhook(secret) : null;
      const doFetch = options.fetch ?? fetch;
      const delays = options.delaysMs ?? [1000, 5000, 30000];
      const tries = 1 + (options.retries ?? 3);
      for (let i = 0; i < tries; i++) {
        if (i > 0) await sleep(delays[Math.min(i - 1, delays.length - 1)] ?? 0);
        const headers: Record<string, string> = { "content-type": "application/json", "webhook-id": webhookId };
        if (wh) {
          const ts = new Date(); // fresh on every try
          headers["webhook-timestamp"] = String(Math.floor(ts.getTime() / 1000));
          headers["webhook-signature"] = wh.sign(webhookId, ts, body);
        } else if (token) headers.authorization = `Bearer ${token}`;
        const ctl = new AbortController();
        const timer = setTimeout(() => ctl.abort(), options.timeoutMs ?? 10_000);
        try {
          const res = await doFetch(url, { method: "POST", headers, body, signal: ctl.signal });
          const text = await res.text().catch(() => "");
          result.status = res.status;
          result.body = text.slice(0, 2000);
          if (res.status >= 200 && res.status < 300) {
            result.delivered = true;
            if (res.status === 202) {
              if (/"status"\s*:\s*"test"/.test(text)) log.info(`Salesforge: received in test mode (${formId}).`);
              else if (/needs_review/.test(text)) log.warn(`Salesforge: lead from ${formId} needs review (name or phone missing).`);
            }
            return result;
          }
          if (res.status === 409) { result.delivered = true; return result; }
          if (!isRetry(res.status)) break; // config or data problem: do not retry
        } catch (e) {
          result.status = null;
          result.body = e instanceof Error ? e.message : "network error";
        } finally {
          clearTimeout(timer);
        }
      }
    }
  } catch (e) {
    result.body = e instanceof Error ? e.message : "unexpected error";
  }
  if (!result.delivered && options.keepOnFailure !== false) keep(result, payload, options, log);
  return result;
}

function keep(r: SendResult, payload: Payload, options: SendOptions, log: Logger) {
  const rec = { formId: r.formId, listener: r.listener, status: r.status, webhookId: r.webhookId, body: payload };
  try {
    const store = options.store === undefined ? defaultStore() : options.store;
    if (!store) throw new Error("no store");
    store.addUndelivered(rec);
    log.error(`Salesforge lead NOT delivered (saved for resend) ${JSON.stringify({ ...rec, body: undefined })}`);
  } catch {
    log.error(`Salesforge lead NOT delivered ${JSON.stringify(rec)}`);
  }
}

/** The one call every form makes. Builds the standard body and delivers it. Never throws. */
export async function sendLeadToSalesforge(
  formId: string,
  submitted: Record<string, unknown>,
  context: Context = {},
  options: SendOptions = {},
): Promise<SendResult> {
  const log = options.logger ?? console;
  const empty: SendResult = { delivered: false, status: null, body: "", webhookId: "", formId, listener: null, fallback: false, skipped: true };
  try {
    const entry = SALESFORGE_FORMS[formId];
    if (!entry) {
      log.error(`Salesforge: unknown form id "${formId}"; nothing sent.`);
      return empty;
    }
    const settings = typeof options.settings === "function" ? options.settings() : options.settings ?? getSalesforgeSettings({ env: options.env, store: options.store });
    if (settings.forms[formId]?.enabled === false) return { ...empty, body: "form switched off" };
    const payload = buildPayload(formId, entry, submitted, context, settings.countryCode);
    if (!payload.phone || !payload.name) log.warn(`Salesforge: lead from ${formId} has no name or phone; it will land in "needs review".`);
    return await deliverPayload(formId, payload, { ...options, settings });
  } catch (e) {
    log.error("Salesforge: unexpected error", e instanceof Error ? e.message : e);
    return { ...empty, skipped: false, body: "unexpected error" };
  }
}
