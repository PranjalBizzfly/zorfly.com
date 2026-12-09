"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Archive, Ban, CheckCheck, Eye, EyeOff, Loader2, LogOut, RotateCcw, Search, Star, StarOff, Trash2, Undo2, UploadCloud, X } from "lucide-react";
import {
  CATEGORIES, LIMITS, STATUSES, STATUS_LABEL, type AdminQuestion, type Category, type Status,
} from "@/lib/ama/types";

const field =
  "w-full rounded-lg border border-black/15 bg-surface px-3 py-2.5 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 sm:text-sm";
const btn =
  "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-black/15 px-3 py-2 text-xs font-semibold transition hover:bg-tint disabled:cursor-not-allowed disabled:opacity-50";
const btnPrimary = "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-brand-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-800 disabled:opacity-50";

const BADGE: Record<Status, string> = {
  pending: "bg-amber-100 text-amber-900 dark:bg-amber-400/15 dark:text-amber-200",
  shortlisted: "bg-sky-100 text-sky-900 dark:bg-sky-400/15 dark:text-sky-200",
  approved: "bg-emerald-100 text-emerald-900 dark:bg-emerald-400/15 dark:text-emerald-200",
  answered: "bg-violet-100 text-violet-900 dark:bg-violet-400/15 dark:text-violet-200",
  published: "bg-brand-200 text-brand-900 dark:bg-brand-400/20 dark:text-brand-200",
  rejected: "bg-red-100 text-red-900 dark:bg-red-400/15 dark:text-red-200",
  archived: "bg-zinc-200 text-zinc-800 dark:bg-zinc-400/15 dark:text-zinc-300",
};
const fmt = (iso: string) => new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });

async function api<T = unknown>(url: string, method = "GET", body?: unknown): Promise<T> {
  const res = await fetch(url, { method, headers: body ? { "Content-Type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined });
  const json = (await res.json().catch(() => ({}))) as { error?: string };
  if (res.status === 401) { window.location.reload(); throw new Error("Session expired."); }
  if (!res.ok) throw new Error(json.error ?? "Request failed.");
  return json as T;
}

/* ---------------- Login ---------------- */
export function AdminLogin({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setErr("");
    try { await api("/api/ama/admin/login", "POST", { password: pw }); router.refresh(); }
    catch (x) { setErr((x as Error).message); setBusy(false); }
  }
  return (
    <div className="mx-auto max-w-md px-4 py-20">
      <form onSubmit={submit} className="rounded-3xl border border-black/10 bg-surface p-6 shadow-card sm:p-8">
        <h1 className="text-2xl font-bold">AMA admin</h1>
        <p className="mt-1 text-sm text-fg/65">Sign in to review and answer questions.</p>
        {!configured && <p className="mt-4 rounded-lg bg-amber-100 p-3 text-sm text-amber-900">Sign-in is not configured on this server (AMA_ADMIN_PASSWORD is missing or shorter than 12 characters).</p>}
        <label className="mt-5 block text-sm font-medium">
          Password
          <input type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} required className={`${field} mt-1.5`} />
        </label>
        <button type="submit" disabled={busy || !configured} className={`${btnPrimary} mt-5 w-full`}>
          {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />} Sign in
        </button>
        <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">{err}</p>
      </form>
    </div>
  );
}

/* ---------------- Dashboard ---------------- */
type ListResp = { items: AdminQuestion[]; total: number; page: number; hasMore: boolean; counts: Record<string, number> };

export function AdminAma({ adminId }: { adminId: string }) {
  const router = useRouter();
  const [data, setData] = useState<ListResp | null>(null);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [shortOnly, setShortOnly] = useState(false);
  const [sort, setSort] = useState<"desc" | "asc">("desc");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState<AdminQuestion | null>(null);
  const [bulkStatus, setBulkStatus] = useState("");
  const [bulkBusy, setBulkBusy] = useState(false);
  const seq = useRef(0);

  const load = useCallback(async () => {
    const my = ++seq.current;
    setLoading(true);
    try {
      const p = new URLSearchParams({ page: String(page), limit: "25", sort });
      if (q.trim()) p.set("q", q.trim());
      if (category) p.set("category", category);
      if (status) p.set("status", status);
      if (shortOnly) p.set("shortlisted", "1");
      const d = await api<ListResp>(`/api/ama/admin/questions?${p}`);
      if (my === seq.current) setData(d);
    } catch (e) {
      if (my === seq.current) setMsg({ ok: false, text: (e as Error).message });
    } finally {
      if (my === seq.current) setLoading(false);
    }
  }, [q, category, status, shortOnly, sort, page]);

  useEffect(() => {
    const t = setTimeout(() => void load(), q ? 300 : 0);
    return () => clearTimeout(t);
  }, [load, q]);

  const resetPage = () => setPage(1);
  const toggle = (id: string) => setSel((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const items = data?.items ?? [];
  const allSelected = items.length > 0 && items.every((i) => sel.has(i.id));

  async function runBulk(body: object, confirmText?: string) {
    if (confirmText && !window.confirm(confirmText)) return;
    setBulkBusy(true); setMsg(null);
    try {
      const r = await api<{ done: number; failed: { id: string; error: string }[] }>("/api/ama/admin/questions/bulk", "POST", { ids: [...sel], ...body });
      setMsg({ ok: !r.failed.length, text: `${r.done} updated${r.failed.length ? `, ${r.failed.length} skipped: ${r.failed[0].error}` : "."}` });
      setSel(new Set());
      await load();
    } catch (e) { setMsg({ ok: false, text: (e as Error).message }); }
    finally { setBulkBusy(false); }
  }

  async function logout() {
    await api("/api/ama/admin/login", "DELETE").catch(() => {});
    router.refresh();
  }

  const stat = (label: string, key: string, value: string) => (
    <button key={label} type="button" aria-pressed={status === value && !shortOnly}
      onClick={() => { setStatus(value); setShortOnly(false); resetPage(); }}
      className={`rounded-xl border px-3 py-2 text-left transition ${status === value && !shortOnly ? "border-brand-700 bg-tint" : "border-black/10 hover:bg-tint"}`}>
      <span className="block text-xl font-bold tabular-nums">{data?.counts[key] ?? 0}</span>
      <span className="block text-xs text-fg/65">{label}</span>
    </button>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">AMA management</h1>
          <p className="text-sm text-fg/70">Signed in as {adminId}</p>
        </div>
        <button type="button" onClick={logout} className={btn}><LogOut className="h-4 w-4" aria-hidden="true" /> Sign out</button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        {stat("All", "all", "")}
        {STATUSES.map((s) => stat(STATUS_LABEL[s], s, s))}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_auto]">
        <div className="relative sm:col-span-2 lg:col-span-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fg/45" aria-hidden="true" />
          <input type="search" value={q} onChange={(e) => { setQ(e.target.value); resetPage(); }} aria-label="Search questions" placeholder="Search question, answer, name, email…" className={`${field} pl-9`} />
        </div>
        <select value={category} onChange={(e) => { setCategory(e.target.value); resetPage(); }} aria-label="Filter by category" className={field}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={status} onChange={(e) => { setStatus(e.target.value); resetPage(); }} aria-label="Filter by status" className={field}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
        </select>
        <select value={sort} onChange={(e) => { setSort(e.target.value as "asc" | "desc"); resetPage(); }} aria-label="Sort by date" className={field}>
          <option value="desc">Newest first</option>
          <option value="asc">Oldest first</option>
        </select>
        <button type="button" aria-pressed={shortOnly} onClick={() => { setShortOnly(!shortOnly); resetPage(); }}
          className={`${btn} ${shortOnly ? "border-brand-700 bg-tint" : ""}`}>
          <Star className="h-4 w-4" aria-hidden="true" /> Shortlist ({data?.counts.shortlistedFlag ?? 0})
        </button>
      </div>

      {sel.size > 0 && (
        <div className="sticky top-16 z-20 mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-brand-300 bg-surface p-3 shadow-card" role="region" aria-label="Bulk actions">
          <span className="mr-1 text-sm font-semibold">{sel.size} selected</span>
          <button type="button" disabled={bulkBusy} onClick={() => runBulk({ action: "shortlist" })} className={btn}><Star className="h-4 w-4" aria-hidden="true" /> Shortlist</button>
          <button type="button" disabled={bulkBusy} onClick={() => runBulk({ action: "unshortlist" })} className={btn}><StarOff className="h-4 w-4" aria-hidden="true" /> Unshortlist</button>
          <select value={bulkStatus} onChange={(e) => setBulkStatus(e.target.value)} aria-label="Bulk status" className="min-h-10 rounded-lg border border-black/15 bg-surface px-2 text-xs">
            <option value="">Set status…</option>
            {STATUSES.filter((s) => s !== "published").map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
          </select>
          <button type="button" disabled={bulkBusy || !bulkStatus} onClick={() => runBulk({ action: "status", status: bulkStatus })} className={btn}>Apply</button>
          <button type="button" disabled={bulkBusy} onClick={() => runBulk({ action: "delete" }, `Permanently delete ${sel.size} question(s)? This cannot be undone.`)} className={`${btn} text-red-700 dark:text-red-300`}><Trash2 className="h-4 w-4" aria-hidden="true" /> Delete</button>
          <button type="button" onClick={() => setSel(new Set())} className={`${btn} ml-auto`}>Clear</button>
        </div>
      )}

      <div role="status" aria-live="polite" className="mt-4 min-h-6 text-sm">
        {msg && <p className={msg.ok ? "text-link" : "text-red-600 dark:text-red-400"}>{msg.text}</p>}
      </div>

      <div className="mt-2 overflow-hidden rounded-2xl border border-black/10 bg-surface">
        <div className="flex items-center gap-3 border-b border-black/10 px-4 py-2.5 text-xs text-fg/65">
          <label className="flex cursor-pointer items-center gap-2">
            <input type="checkbox" checked={allSelected} onChange={() => setSel(allSelected ? new Set() : new Set(items.map((i) => i.id)))} className="h-4 w-4 accent-brand-700" />
            Select all on page
          </label>
          <span className="ml-auto flex items-center gap-2">{loading && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />}{data ? `${data.total} total` : ""}</span>
        </div>
        {!loading && items.length === 0 ? (
          <p className="p-10 text-center text-sm text-fg/70">No questions match these filters.</p>
        ) : (
          <ul className="divide-y divide-black/10">
            {items.map((i) => (
              <li key={i.id} className="flex items-start gap-3 px-4 py-3.5">
                <input type="checkbox" checked={sel.has(i.id)} onChange={() => toggle(i.id)} aria-label={`Select question: ${i.question.slice(0, 60)}`} className="mt-1.5 h-5 w-5 shrink-0 accent-brand-700" />
                <button type="button" onClick={() => setOpen(i)} className="min-w-0 flex-1 text-left">
                  <span className="flex flex-wrap items-center gap-2 text-xs">
                    <span className={`rounded-full px-2 py-0.5 font-semibold ${BADGE[i.status]}`}>{STATUS_LABEL[i.status]}</span>
                    {i.shortlisted && <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" aria-label="Shortlisted" />}
                    <span className="text-fg/70">{i.category}</span>
                    <span className="text-fg/50">{fmt(i.createdAt)}</span>
                    <span className="text-fg/70">{i.isAnonymous ? "Anonymous" : i.name || "No name"}</span>
                  </span>
                  <span className="mt-1 line-clamp-2 break-words text-sm font-medium">{i.question}</span>
                </button>
                <button type="button" onClick={() => setOpen(i)} className={`${btn} hidden shrink-0 sm:inline-flex`}>Open</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {data && (data.page > 1 || data.hasMore) && (
        <div className="mt-4 flex items-center justify-center gap-3 text-sm">
          <button type="button" className={btn} disabled={page <= 1 || loading} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {data.page}</span>
          <button type="button" className={btn} disabled={!data.hasMore || loading} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}

      {open && (
        <Detail key={open.id} initial={open} onClose={() => setOpen(null)}
          onChanged={(item) => { setOpen(item); void load(); }} onDeleted={() => { setOpen(null); void load(); setMsg({ ok: true, text: "Question deleted." }); }} />
      )}
    </div>
  );
}

/* ---------------- Detail / answer editor ---------------- */
function Detail({ initial, onClose, onChanged, onDeleted }: {
  initial: AdminQuestion; onClose: () => void; onChanged: (q: AdminQuestion) => void; onDeleted: () => void;
}) {
  const [item, setItem] = useState(initial);
  const [answer, setAnswer] = useState(initial.answer);
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  const dirty = answer !== item.answer;

  useEffect(() => { closeRef.current = onClose; });
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeRef.current(); };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); prev?.focus(); };
  }, []);

  async function act(body: object, okText: string) {
    if (busy) return;
    setBusy(true); setNote(null);
    try {
      const r = await api<{ item: AdminQuestion }>(`/api/ama/admin/questions/${item.id}`, "PATCH", body);
      setItem(r.item); setAnswer(r.item.answer); onChanged(r.item);
      setNote({ ok: true, text: okText });
    } catch (e) { setNote({ ok: false, text: (e as Error).message }); }
    finally { setBusy(false); }
  }
  async function del() {
    if (!window.confirm("Permanently delete this question? This cannot be undone.")) return;
    setBusy(true);
    try { await api(`/api/ama/admin/questions/${item.id}`, "DELETE"); onDeleted(); }
    catch (e) { setNote({ ok: false, text: (e as Error).message }); setBusy(false); }
  }

  const locked = item.published;
  const canPublish = (item.status === "approved" || item.status === "answered") && item.answer.trim() && !dirty && !item.published;
  const author = item.isAnonymous || !item.name || !item.showName ? "Anonymous" : item.name;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 sm:items-center sm:p-6" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="detail-h" tabIndex={-1}
        className="flex max-h-[100dvh] w-full max-w-3xl flex-col overflow-hidden bg-surface shadow-2xl outline-none sm:max-h-[92vh] sm:rounded-3xl">
        <div className="flex items-start justify-between gap-3 border-b border-black/10 p-4 sm:p-5">
          <div className="min-w-0">
            <h2 id="detail-h" className="text-lg font-bold">Question details</h2>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-xs">
              <span className={`rounded-full px-2 py-0.5 font-semibold ${BADGE[item.status]}`}>{STATUS_LABEL[item.status]}</span>
              {item.shortlisted && <span className="flex items-center gap-1 text-amber-600"><Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />Shortlisted</span>}
              <span className="text-fg/70">Submitted {fmt(item.createdAt)}</span>
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className={`${btn} shrink-0`}><X className="h-4 w-4" aria-hidden="true" /></button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
          <p className="whitespace-pre-line break-words rounded-xl bg-tint p-4 text-sm leading-7 ring-1 ring-tint2">{item.question}</p>

          <dl className="grid gap-3 rounded-xl border border-black/10 p-4 text-sm sm:grid-cols-2">
            <div className="sm:col-span-2 text-xs font-semibold uppercase tracking-wide text-fg/70">Private submitter information (admin only)</div>
            <div><dt className="text-xs text-fg/70">Name</dt><dd>{item.isAnonymous ? <em>Anonymous: none stored</em> : item.name || <em>Not provided</em>}</dd></div>
            <div><dt className="text-xs text-fg/70">Email</dt><dd className="break-all">{item.isAnonymous ? <em>Anonymous: none stored</em> : item.email || <em>Not provided</em>}</dd></div>
            <div><dt className="text-xs text-fg/70">Last updated</dt><dd>{fmt(item.updatedAt)}{item.adminId ? ` by ${item.adminId}` : ""}</dd></div>
            <div>
              <dt className="text-xs text-fg/70">Shown publicly as</dt>
              <dd className="flex flex-wrap items-center gap-2">{author}
                {!item.isAnonymous && item.name && (
                  <button type="button" disabled={busy || locked} onClick={() => act({ action: "show_name", value: !item.showName }, item.showName ? "Name hidden." : "Name will be shown when published.")} className={btn}>
                    {item.showName ? <><EyeOff className="h-3.5 w-3.5" aria-hidden="true" />Hide name</> : <><Eye className="h-3.5 w-3.5" aria-hidden="true" />Approve showing name</>}
                  </button>
                )}
              </dd>
            </div>
          </dl>

          <label className="block text-sm font-medium">
            Category
            <select value={item.category} disabled={busy || locked} onChange={(e) => act({ action: "set_category", category: e.target.value as Category }, "Category updated.")} className={`${field} mt-1.5`}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="answer" className="text-sm font-medium">Answer</label>
              <button type="button" onClick={() => setPreview(!preview)} className={btn}><Eye className="h-4 w-4" aria-hidden="true" />{preview ? "Edit" : "Preview"}</button>
            </div>
            {locked && <p className="mt-2 rounded-lg bg-amber-100 p-3 text-xs text-amber-900">This answer is live. Unpublish it to edit.</p>}
            {preview ? (
              <article className="mt-2 rounded-2xl border border-black/10 p-5" aria-label="Public preview">
                <p className="text-xs text-fg/70"><span className="rounded-full bg-tint2 px-2.5 py-0.5 font-semibold text-link">{item.category}</span> · {author}</p>
                <h3 className="mt-2 font-semibold">{item.question}</h3>
                <p className="mt-3 whitespace-pre-line text-sm leading-7">{answer || <em className="text-fg/50">No answer yet.</em>}</p>
              </article>
            ) : (
              <>
                <textarea id="answer" rows={9} value={answer} readOnly={locked} onChange={(e) => setAnswer(e.target.value)} maxLength={LIMITS.answer + 200} className={`${field} mt-2 resize-y`} placeholder="Write the answer here…" />
                <p className={`mt-1 text-right text-xs tabular-nums ${answer.length > LIMITS.answer ? "text-red-600" : "text-fg/70"}`}>{answer.length} / {LIMITS.answer}</p>
              </>
            )}
          </div>
          <div role="status" aria-live="polite" className="min-h-5 text-sm">{note && <p className={note.ok ? "text-link" : "text-red-600 dark:text-red-400"}>{note.text}</p>}</div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-black/10 bg-surface p-4 sm:p-5">
          {!locked && <button type="button" disabled={busy || !dirty} onClick={() => act({ action: "save_answer", answer }, "Draft saved.")} className={btn}>Save draft</button>}
          {!locked && <button type="button" disabled={busy || !answer.trim()} onClick={() => act({ action: "save_answer", answer, markAnswered: true }, "Saved and marked answered.")} className={btn}><CheckCheck className="h-4 w-4" aria-hidden="true" />Mark answered</button>}
          {item.published
            ? <button type="button" disabled={busy} onClick={() => act({ action: "unpublish" }, "Unpublished. It is no longer visible to the public.")} className={btnPrimary}><Undo2 className="h-4 w-4" aria-hidden="true" />Unpublish</button>
            : <button type="button" disabled={busy || !canPublish} title={canPublish ? "" : "Approve, write and save an answer first"} onClick={() => act({ action: "publish" }, "Published. It is now visible on the AMA page.")} className={btnPrimary}><UploadCloud className="h-4 w-4" aria-hidden="true" />Publish</button>}
          {item.shortlisted
            ? <button type="button" disabled={busy} onClick={() => act({ action: "unshortlist" }, "Removed from shortlist.")} className={btn}><StarOff className="h-4 w-4" aria-hidden="true" />Unshortlist</button>
            : <button type="button" disabled={busy} onClick={() => act({ action: "shortlist" }, "Shortlisted.")} className={btn}><Star className="h-4 w-4" aria-hidden="true" />Shortlist</button>}
          {!item.published && item.status !== "approved" && item.status !== "answered" && <button type="button" disabled={busy} onClick={() => act({ action: "status", status: "approved" }, "Approved.")} className={btn}><CheckCheck className="h-4 w-4" aria-hidden="true" />Approve</button>}
          {!locked && item.status !== "rejected" && <button type="button" disabled={busy} onClick={() => act({ action: "status", status: "rejected" }, "Rejected.")} className={btn}><Ban className="h-4 w-4" aria-hidden="true" />Reject</button>}
          {item.status !== "archived" && <button type="button" disabled={busy} onClick={() => act({ action: "status", status: "archived" }, "Archived.")} className={btn}><Archive className="h-4 w-4" aria-hidden="true" />Archive</button>}
          {(item.status === "rejected" || item.status === "archived") && <button type="button" disabled={busy} onClick={() => act({ action: "status", status: "pending" }, "Restored to Pending Review.")} className={btn}><RotateCcw className="h-4 w-4" aria-hidden="true" />Restore</button>}
          <button type="button" disabled={busy} onClick={del} className={`${btn} ml-auto text-red-700 dark:text-red-300`}><Trash2 className="h-4 w-4" aria-hidden="true" />Delete</button>
        </div>
      </div>
    </div>
  );
}
