"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

type Src = "saved here" | "from env var" | "not set";
type View = {
  routes: string[];
  countryCode: { value: string; source: Src };
  listeners: {
    name: string;
    url: { value: string; source: Src };
    secret: { masked: string; source: Src };
    token: { masked: string; source: Src };
    forms: string[];
  }[];
  forms: { id: string; name: string; enabled: boolean; route: string }[];
  undelivered: { id: string; formId: string; listener: string | null; status: number | null; createdAt: string }[];
};
type Draft = Record<string, { url: string; secret: string; token: string; method: "signature" | "bearer" | "link" }>;

const field =
  "w-full rounded-lg border border-black/15 bg-surface px-3 py-2.5 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 sm:text-sm";
const btn =
  "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-black/15 px-3 py-2 text-xs font-semibold transition hover:bg-tint disabled:cursor-not-allowed disabled:opacity-50";
const btnPrimary = "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-brand-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-800 disabled:opacity-50";
const card = "mt-6 rounded-3xl border border-black/10 bg-surface p-5 shadow-card sm:p-6";
const fmt = (iso: string) => new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
const tag = (s: Src) => <span className="ml-2 text-xs font-normal text-fg/60">({s})</span>;

async function api<T>(method: "GET" | "POST", body?: unknown): Promise<T> {
  const res = await fetch("/api/salesforge/admin", {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = (await res.json().catch(() => ({}))) as { error?: string };
  if (res.status === 401) { window.location.reload(); throw new Error("Session expired."); }
  if (!res.ok) throw new Error(json.error ?? "Request failed.");
  return json as T;
}

export function AdminSalesforge() {
  const [view, setView] = useState<View | null>(null);
  const [draft, setDraft] = useState<Draft>({});
  const [forms, setForms] = useState<Record<string, { enabled: boolean; route: string }>>({});
  const [cc, setCc] = useState("");
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState("");
  const [tests, setTests] = useState<Record<string, string>>({});

  const load = useCallback((v: View) => {
    setView(v);
    setDraft(Object.fromEntries(v.listeners.map((l) => [l.name, { url: "", secret: "", token: "", method: l.secret.masked ? "signature" : l.token.masked ? "bearer" : l.url.value ? "link" : "signature" }])) as Draft);
    setForms(Object.fromEntries(v.forms.map((f) => [f.id, { enabled: f.enabled, route: f.route }])));
    setCc(v.countryCode.value);
  }, []);

  useEffect(() => {
    api<View>("GET").then(load).catch((e) => setMsg((e as Error).message));
  }, [load]);

  async function run<T>(key: string, fn: () => Promise<T>): Promise<T | undefined> {
    setBusy(key); setMsg("");
    try { return await fn(); } catch (e) { setMsg((e as Error).message); } finally { setBusy(""); }
  }

  const save = () => run("save", async () => {
    const listeners = Object.fromEntries(Object.entries(draft).map(([n, d]) => [n, {
      url: d.url,
      secret: d.method === "signature" ? d.secret : "",
      token: d.method === "bearer" ? d.token : "",
    }]));
    load(await api<View>("POST", { action: "save", countryCode: cc, listeners, forms }));
    setMsg("Saved. The next lead uses these settings.");
  });
  const clear = (listener: string, f: string) => run(`clear-${listener}-${f}`, async () => load(await api<View>("POST", { action: "clear", listener, field: f })));
  const test = (formId: string) => run(`test-${formId}`, async () => {
    const r = await api<{ delivered: boolean; status: number | null; listener: string | null; response: string; skipped: boolean }>("POST", { action: "test", formId });
    setTests((t) => ({ ...t, [formId]: r.skipped ? "Form is switched off or has no listener." : `${r.delivered ? "Delivered" : "Not delivered"} · ${r.listener ?? "no listener"} · ${r.status ?? "no answer"} · ${r.response || "(empty)"}` }));
  });
  const resend = (id: string) => run(`resend-${id}`, async () => {
    const r = await api<{ delivered: boolean; status: number | null; response: string; view: View }>("POST", { action: "resend", id });
    load(r.view);
    setMsg(r.delivered ? "Resent and delivered." : `Still not delivered (${r.status ?? "no answer"}): ${r.response}`);
  });

  if (!view) return <div className="mx-auto max-w-4xl px-4 py-16 text-sm">{msg || "Loading..."}</div>;
  const set = (n: string, p: Partial<Draft[string]>) => setDraft((d) => ({ ...d, [n]: { ...d[n], ...p } }));

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-2xl font-bold">Salesforge settings</h1>
      <p className="mt-1 text-sm text-fg/65">Where leads from the website go. A value saved here wins over its environment variable.</p>
      <p role="status" className="mt-3 min-h-5 text-sm">{msg}</p>

      {view.listeners.map((l) => {
        const d = draft[l.name];
        if (!d) return null;
        return (
          <section key={l.name} className={card} aria-label={`${l.name} listener`}>
            <h2 className="text-lg font-bold">{l.name === "default" ? "Default listener" : `Route ${l.name}`}</h2>
            <p className="text-xs text-fg/60">Used by: {l.forms.length ? l.forms.join(", ") : "no forms"}</p>
            <label className="mt-4 block text-sm font-medium">URL{tag(l.url.source)}
              <input className={`${field} mt-1.5`} placeholder={l.url.value || "https://…"} value={d.url} onChange={(e) => set(l.name, { url: e.target.value })} />
            </label>
            {l.url.value && <p className="mt-1 break-all text-xs text-fg/60">In force: {l.url.value}</p>}
            <label className="mt-4 block text-sm font-medium">Authentication
              <select className={`${field} mt-1.5`} value={d.method} onChange={(e) => set(l.name, { method: e.target.value as Draft[string]["method"] })}>
                <option value="signature">Signature (secret)</option>
                <option value="bearer">Bearer token</option>
                <option value="link">Secret link only</option>
              </select>
            </label>
            {d.method === "signature" && (
              <label className="mt-4 block text-sm font-medium">Secret{tag(l.secret.source)}
                <input type="password" autoComplete="off" className={`${field} mt-1.5`} placeholder={l.secret.masked || "whsec_…"} value={d.secret} onChange={(e) => set(l.name, { secret: e.target.value })} />
                <span className="text-xs font-normal text-fg/60">Leave empty to keep the current one.</span>
              </label>
            )}
            {d.method === "bearer" && (
              <label className="mt-4 block text-sm font-medium">Token{tag(l.token.source)}
                <input type="password" autoComplete="off" className={`${field} mt-1.5`} placeholder={l.token.masked} value={d.token} onChange={(e) => set(l.name, { token: e.target.value })} />
                <span className="text-xs font-normal text-fg/60">Leave empty to keep the current one.</span>
              </label>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {(["url", "secret", "token"] as const).filter((f) => l[f].source === "saved here" || (f === "url" && l.url.source === "saved here")).map((f) => (
                <button key={f} type="button" className={btn} disabled={!!busy} onClick={() => clear(l.name, f)}>Clear saved {f}</button>
              ))}
            </div>
          </section>
        );
      })}

      <section className={card} aria-label="Forms">
        <h2 className="text-lg font-bold">Forms</h2>
        <div className="mt-3 divide-y divide-black/10">
          {view.forms.map((f) => (
            <div key={f.id} className="flex flex-wrap items-center gap-3 py-3 text-sm">
              <label className="flex items-center gap-2 font-medium">
                <input type="checkbox" checked={forms[f.id]?.enabled ?? true} onChange={(e) => setForms((s) => ({ ...s, [f.id]: { ...s[f.id], enabled: e.target.checked } }))} />
                {f.name} <span className="text-xs font-normal text-fg/60">({f.id})</span>
              </label>
              <select aria-label={`Route for ${f.name}`} className={`${field} !w-auto`} value={forms[f.id]?.route ?? "default"} onChange={(e) => setForms((s) => ({ ...s, [f.id]: { ...s[f.id], route: e.target.value } }))}>
                <option value="default">default listener</option>
                {view.routes.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
              <button type="button" className={`${btn} ml-auto`} disabled={!!busy} onClick={() => test(f.id)}>
                {busy === `test-${f.id}` && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />} Send test lead
              </button>
              {tests[f.id] && <p className="w-full break-all text-xs text-fg/70">{tests[f.id]}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className={card} aria-label="Default country code">
        <h2 className="text-lg font-bold">Default country code{tag(view.countryCode.source)}</h2>
        <input className={`${field} mt-3 max-w-40`} placeholder="+91" value={cc} onChange={(e) => setCc(e.target.value)} aria-label="Default country code" />
      </section>

      <button type="button" className={`${btnPrimary} mt-6`} disabled={!!busy} onClick={save}>
        {busy === "save" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />} Save settings
      </button>

      <section className={card} aria-label="Not delivered">
        <h2 className="text-lg font-bold">Not delivered</h2>
        {view.undelivered.length === 0 ? <p className="mt-2 text-sm text-fg/65">Every lead has been delivered.</p> : (
          <ul className="mt-3 divide-y divide-black/10 text-sm">
            {view.undelivered.map((u) => (
              <li key={u.id} className="flex flex-wrap items-center gap-3 py-2.5">
                <span className="font-medium">{u.formId}</span>
                <span className="text-fg/65">{u.listener ?? "no listener"} · {u.status ?? "no answer"} · {fmt(u.createdAt)}</span>
                <button type="button" className={`${btn} ml-auto`} disabled={!!busy} onClick={() => resend(u.id)}>
                  {busy === `resend-${u.id}` && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />} Resend
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
