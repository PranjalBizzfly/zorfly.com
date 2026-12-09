"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Loader2, Search, UserRound } from "lucide-react";
import { CATEGORIES, type PublicQA } from "@/lib/ama/types";

type Page = { items: PublicQA[]; total: number; page: number; hasMore: boolean };

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

function Card({ qa }: { qa: PublicQA }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li className="rounded-2xl border border-black/10 bg-surface shadow-sm transition hover:border-brand-300">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}
          className="flex w-full items-start justify-between gap-4 rounded-2xl p-5 text-left">
          <span>
            <span className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-tint2 px-2.5 py-0.5 font-semibold text-link">{qa.category}</span>
              <time dateTime={qa.publishedAt} className="text-fg/70">{fmt(qa.publishedAt)}</time>
              <span className="flex items-center gap-1 text-fg/70"><UserRound className="h-3 w-3" aria-hidden="true" />{qa.author}</span>
            </span>
            <span className="mt-2 block text-base font-semibold leading-snug">{qa.question}</span>
          </span>
          <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-link transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
      </h3>
      {/* Always in the DOM (hidden attribute) so the answer text stays crawlable. */}
      <div id={id} hidden={!open} className="border-t border-black/10 px-5 pb-5 pt-4">
        <p className="whitespace-pre-line text-sm leading-7 text-fg/85">{qa.answer}</p>
      </div>
    </li>
  );
}

export function PublicQAList({ initial }: { initial: Page }) {
  const [data, setData] = useState<Page>(initial);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const seq = useRef(0);
  const first = useRef(true);

  async function load(page: number, append: boolean, query: string, cat: string) {
    const my = ++seq.current;
    setLoading(true);
    setError("");
    try {
      const p = new URLSearchParams({ page: String(page), limit: "10" });
      if (query) p.set("q", query);
      if (cat) p.set("category", cat);
      const res = await fetch(`/api/ama/questions?${p}`);
      if (!res.ok) throw new Error();
      const json = (await res.json()) as Page;
      if (my !== seq.current) return; // a newer request superseded this one
      setData((d) => ({ ...json, items: append ? [...d.items, ...json.items] : json.items }));
    } catch {
      if (my === seq.current) setError("We could not load questions. Please try again.");
    } finally {
      if (my === seq.current) setLoading(false);
    }
  }

  // Re-query when filters change (debounced for typing); skip the first render, which uses server data.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const t = setTimeout(() => void load(1, false, q.trim(), category), 300);
    return () => clearTimeout(t);
  }, [q, category]);

  const chip = (label: string, value: string) => (
    <button key={label} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}
      className={`min-h-9 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${category === value ? "border-brand-700 bg-brand-700 text-white" : "border-black/15 hover:border-brand-400 hover:bg-tint"}`}>
      {label}
    </button>
  );

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg/45" aria-hidden="true" />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} maxLength={100} aria-label="Search published questions"
          placeholder="Search questions and answers…"
          className="w-full rounded-lg border border-black/15 bg-surface py-3 pl-10 pr-3.5 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 sm:text-sm" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {chip("All", "")}
        {CATEGORIES.map((c) => chip(c, c))}
      </div>

      <p className="mt-6 text-sm text-fg/70" role="status" aria-live="polite">
        {loading && !data.items.length ? "Loading…" : `${data.total} ${data.total === 1 ? "question" : "questions"}`}
      </p>

      {error && (
        <p className="mt-3 rounded-xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">
          {error}{" "}
          <button type="button" className="font-semibold underline" onClick={() => void load(1, false, q.trim(), category)}>Retry</button>
        </p>
      )}

      {data.items.length > 0 ? (
        <ul className={`mt-3 space-y-3 transition-opacity ${loading ? "opacity-60" : ""}`}>
          {data.items.map((qa) => <Card key={qa.id} qa={qa} />)}
        </ul>
      ) : (
        !loading && !error && (
          <div className="mt-3 rounded-2xl border border-dashed border-black/15 p-10 text-center text-sm text-fg/65">
            {q || category ? "No published questions match your search. Try a different word or category." : "No answers have been published yet. Be the first to ask a question above."}
          </div>
        )
      )}

      {data.hasMore && (
        <div className="mt-6 text-center">
          <button type="button" disabled={loading} onClick={() => void load(data.page + 1, true, q.trim(), category)}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-brand-700 px-6 py-2.5 text-sm font-semibold text-link hover:bg-tint disabled:opacity-60">
            {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />} Load more
          </button>
        </div>
      )}
    </div>
  );
}
