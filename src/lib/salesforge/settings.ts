import { SALESFORGE_FORMS, SALESFORGE_ROUTES } from "./forms";
import { defaultStore, type Store } from "./store";

export type Listener = { url?: string; secret?: string; token?: string };
export type Settings = {
  /** Keys: "default" and each route name (upper-case). */
  listeners: Record<string, Listener>;
  forms: Record<string, { enabled?: boolean; route?: string | null }>;
  countryCode?: string;
};
export type Source = "saved here" | "from env var" | "not set";

const suffix = (listener: string) => (listener === "default" ? "" : `_${listener}`);
export const envName = (listener: string, field: "URL" | "SECRET" | "TOKEN") => `SALESFORGE_INBOUND_${field}${suffix(listener)}`;

export const listenerNames = (): string[] => ["default", ...SALESFORGE_ROUTES];

/** One value, with where it came from: a value saved on the settings page wins over the env var. */
export function pick(saved: Record<string, string>, key: string, env: NodeJS.ProcessEnv, envKey: string): { value: string; source: Source } {
  if (saved[key]) return { value: saved[key], source: "saved here" };
  const e = env[envKey]?.trim();
  return e ? { value: e, source: "from env var" } : { value: "", source: "not set" };
}

export function resolveSettings(saved: Record<string, string>, env: NodeJS.ProcessEnv): Settings {
  const listeners: Settings["listeners"] = {};
  for (const n of listenerNames()) {
    listeners[n] = {
      url: pick(saved, `listener.${n}.url`, env, envName(n, "URL")).value || undefined,
      secret: pick(saved, `listener.${n}.secret`, env, envName(n, "SECRET")).value || undefined,
      token: pick(saved, `listener.${n}.token`, env, envName(n, "TOKEN")).value || undefined,
    };
  }
  const forms: Settings["forms"] = {};
  for (const id of Object.keys(SALESFORGE_FORMS)) {
    const enabled = saved[`form.${id}.enabled`];
    const route = saved[`form.${id}.route`];
    forms[id] = {
      enabled: enabled === undefined ? true : enabled === "1",
      route: route === undefined ? undefined : route === "default" ? null : route,
    };
  }
  return { listeners, forms, countryCode: pick(saved, "countryCode", env, "SALESFORGE_DEFAULT_COUNTRY_CODE").value || undefined };
}

let cache: { at: number; settings: Settings } | null = null;
export const clearSettingsCache = () => { cache = null; };

/**
 * The one settings reader. Saved values beat env vars. Re-reads the database at least every 60 s
 * (and straight after a save), so changes apply with no restart. Pass `store: null` for env only.
 */
export function getSalesforgeSettings(opts: { env?: NodeJS.ProcessEnv; store?: Store | null } = {}): Settings {
  const shared = !opts.env && opts.store === undefined;
  if (shared && cache && Date.now() - cache.at < 60_000) return cache.settings;
  const env = opts.env ?? process.env;
  let saved: Record<string, string> = {};
  try {
    const store = opts.store === undefined ? defaultStore() : opts.store;
    saved = store ? store.all() : {};
  } catch {
    saved = {}; // database unavailable: fall back to env vars
  }
  const settings = resolveSettings(saved, env);
  if (shared) cache = { at: Date.now(), settings };
  return settings;
}
