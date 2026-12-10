import { SALESFORGE_FORMS, SALESFORGE_ROUTES } from "./forms";
import { clearSettingsCache, envName, getSalesforgeSettings, listenerNames, pick } from "./settings";
import { deliverPayload, sendLeadToSalesforge, type Logger, type SendOptions, type SendResult } from "./sender";
import type { Store, UndeliveredRecord } from "./store";

/** What the settings page and its API need. `admin` is the signed-in admin id, or null when signed out. */
export type AdminDeps = {
  admin: string | null;
  store: Store;
  env?: NodeJS.ProcessEnv;
  logger?: Logger;
  send?: SendOptions;
  siteName?: string;
};
export type AdminReply = { status: number; json: Record<string, unknown> };

const mask = (v: string) => (v ? `••••${v.slice(-4)}` : "");
const fail = (status: number, error: string): AdminReply => ({ status, json: { error } });

/** A fresh test lead for a form: only the fields that form has. A new phone number every run. */
export function makeTestSubmission(formId: string, opts: { countryCode?: string; siteName?: string } = {}): Record<string, unknown> {
  const entry = SALESFORGE_FORMS[formId];
  if (!entry) throw new Error(`Unknown form id: ${formId}`);
  const digits = Array.from({ length: 10 }, () => Math.floor(Math.random() * 10)).join("");
  const s: Record<string, unknown> = {};
  const f = entry.fields;
  if (f.name) s[f.name] = `Test Lead (${formId})`;
  if (f.first_name) s[f.first_name] = "Test";
  if (f.last_name) s[f.last_name] = `Lead (${formId})`;
  if (f.phone) s[f.phone] = `${opts.countryCode ?? ""}${digits}`;
  if (f.email) s[f.email] = "test.lead@example.com";
  if (f.notes) s[f.notes] = `Test from ${opts.siteName ?? "Zorfly"}`;
  if (f.city) s[f.city] = "Test City";
  if (f.state) s[f.state] = "Test State";
  if (f.pincode) s[f.pincode] = "000000";
  if (f.language) s[f.language] = "en-IN";
  if (entry.product && "field" in entry.product) s[entry.product.field] = entry.product.options[0];
  for (const x of entry.extras ?? []) s[x] = "sample";
  return s;
}

export function adminView(store: Store, env: NodeJS.ProcessEnv = process.env) {
  const saved = store.all();
  const listeners = listenerNames().map((name) => {
    const url = pick(saved, `listener.${name}.url`, env, envName(name, "URL"));
    const secret = pick(saved, `listener.${name}.secret`, env, envName(name, "SECRET"));
    const token = pick(saved, `listener.${name}.token`, env, envName(name, "TOKEN"));
    return {
      name,
      url,
      secret: { masked: mask(secret.value), source: secret.source },
      token: { masked: mask(token.value), source: token.source },
      forms: Object.entries(SALESFORGE_FORMS)
        .filter(([id, e]) => (saved[`form.${id}.route`] ?? e.route?.toUpperCase() ?? "default") === (name === "default" ? "default" : name))
        .map(([id]) => id),
    };
  });
  const settings = getSalesforgeSettings({ env, store });
  return {
    routes: SALESFORGE_ROUTES,
    countryCode: pick(saved, "countryCode", env, "SALESFORGE_DEFAULT_COUNTRY_CODE"),
    listeners,
    forms: Object.entries(SALESFORGE_FORMS).map(([id, e]) => ({
      id,
      name: e.name,
      enabled: settings.forms[id]?.enabled !== false,
      route: settings.forms[id]?.route ?? e.route?.toUpperCase() ?? "default",
    })),
    undelivered: store.listUndelivered().map((r) => ({ id: r.id, formId: r.formId, listener: r.listener, status: r.status, createdAt: r.createdAt })),
  } satisfies Record<string, unknown>;
}

function validUrl(u: string, env: NodeJS.ProcessEnv): boolean {
  try {
    const p = new URL(u);
    return p.protocol === "https:" || (p.protocol === "http:" && env.NODE_ENV !== "production");
  } catch {
    return false;
  }
}

type Save = {
  countryCode?: unknown;
  listeners?: Record<string, { url?: unknown; secret?: unknown; token?: unknown }>;
  forms?: Record<string, { enabled?: unknown; route?: unknown }>;
};

/** One entry point for every admin action. Refuses anyone who is not a signed-in admin. */
export async function handleAdminAction(action: string, body: Record<string, unknown>, deps: AdminDeps): Promise<AdminReply> {
  if (!deps.admin) return fail(401, "Sign in required.");
  const env = deps.env ?? process.env;
  const log = deps.logger ?? console;
  const { store } = deps;
  const audit = (what: string) => log.info(`Salesforge settings: ${what} by ${deps.admin}`); // never includes a secret

  try {
    switch (action) {
      case "get":
        return { status: 200, json: adminView(store, env) };

      case "save": {
        const b = body as Save;
        const changed: string[] = [];
        if (b.countryCode !== undefined) {
          const cc = String(b.countryCode).trim();
          if (cc && !/^\+\d{1,4}$/.test(cc)) return fail(422, "Country code must look like +91.");
          if (cc) store.set("countryCode", cc); else store.del("countryCode");
          changed.push("country code");
        }
        for (const [name, l] of Object.entries(b.listeners ?? {})) {
          if (!listenerNames().includes(name)) return fail(422, `Unknown listener ${name}.`);
          if (typeof l.url === "string" && l.url.trim()) {
            if (!validUrl(l.url.trim(), env)) return fail(422, `${name}: the URL must start with https://`);
            store.set(`listener.${name}.url`, l.url.trim());
            changed.push(`${name} URL`);
          }
          // An empty secret or token keeps the stored one.
          for (const k of ["secret", "token"] as const) {
            const v = l[k];
            if (typeof v === "string" && v.trim()) {
              store.set(`listener.${name}.${k}`, v.trim(), true);
              changed.push(`${name} ${k}`);
            }
          }
        }
        for (const [id, f] of Object.entries(b.forms ?? {})) {
          if (!SALESFORGE_FORMS[id]) return fail(422, `Unknown form ${id}.`);
          if (typeof f.enabled === "boolean") store.set(`form.${id}.enabled`, f.enabled ? "1" : "0");
          if (typeof f.route === "string") {
            if (f.route !== "default" && !SALESFORGE_ROUTES.includes(f.route)) return fail(422, `Unknown route ${f.route}.`);
            store.set(`form.${id}.route`, f.route);
          }
          changed.push(`form ${id}`);
        }
        clearSettingsCache();
        audit(`saved (${changed.join(", ") || "nothing"})`);
        return { status: 200, json: adminView(store, env) };
      }

      case "clear": {
        const listener = String(body.listener ?? "");
        const field = String(body.field ?? "");
        if (!listenerNames().includes(listener) || !["url", "secret", "token"].includes(field)) return fail(422, "Nothing to clear.");
        store.del(`listener.${listener}.${field}`);
        clearSettingsCache();
        audit(`cleared ${listener} ${field}`);
        return { status: 200, json: adminView(store, env) };
      }

      case "test": {
        const formId = String(body.formId ?? "");
        if (!SALESFORGE_FORMS[formId]) return fail(422, "Unknown form.");
        const settings = getSalesforgeSettings({ env, store });
        const submission = makeTestSubmission(formId, { countryCode: settings.countryCode, siteName: deps.siteName });
        const r: SendResult = await sendLeadToSalesforge(formId, submission, {}, {
          retries: 0, env, store, logger: log, keepOnFailure: false, ...deps.send, settings,
        });
        audit(`test lead for ${formId}: ${r.status ?? "no answer"}`);
        return { status: 200, json: { delivered: r.delivered, status: r.status, listener: r.listener, response: r.body, skipped: r.skipped ?? false } };
      }

      case "resend": {
        const rec: UndeliveredRecord | null = store.getUndelivered(String(body.id ?? ""));
        if (!rec) return fail(404, "That lead is no longer in the list.");
        const r = await deliverPayload(rec.formId, rec.body, { retries: 0, env, store, logger: log, keepOnFailure: false, ...deps.send });
        if (r.delivered) store.removeUndelivered(rec.id);
        audit(`resend ${rec.formId}: ${r.status ?? "no answer"}`);
        return { status: 200, json: { delivered: r.delivered, status: r.status, response: r.body, view: adminView(store, env) } };
      }

      default:
        return fail(400, "Unknown action.");
    }
  } catch (e) {
    log.error("Salesforge admin action failed", e instanceof Error ? e.message : e);
    return fail(500, e instanceof Error ? e.message : "Something went wrong.");
  }
}
