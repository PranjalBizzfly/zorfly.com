"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, Compass, Database, Headset, Mail, Map, Search, Settings, Sparkles, X } from "lucide-react";
import {
  CATEGORIES,
  DIRECTORY,
  KINDS,
  LETTERS,
  POPULAR,
  STRIP,
  categoryCount,
  categoryName,
  hasLetter,
  letterOf,
  type DirectoryItem,
} from "@/data/integrations-directory";

const ICONS = { headset: Headset, mail: Mail, database: Database, sparkles: Sparkles, settings: Settings, map: Map, compass: Compass, book: BookOpen };
type SortKey = "popular" | "az" | "category";
const PAGE = 12;
const TOP_SEARCH_CANDIDATES = ["Email integrations", "Export", "Support", "AI", "Reports", "Servexa", "Reminders"];

const words = (q: string) => q.toLowerCase().split(/\s+/).filter(Boolean);
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function score(d: DirectoryItem, ws: string[]): number {
  if (!ws.length) return 0;
  const name = d.name.toLowerCase();
  const meta = (categoryName(d.category) + " " + d.keywords).toLowerCase();
  const rest = (d.summary + " " + d.audience + " " + d.kind).toLowerCase();
  let total = 0;
  for (const w of ws) {
    if (name.includes(w)) total += 5;
    else if (meta.includes(w)) total += 3;
    else if (rest.includes(w)) total += 1;
    else return -1;
  }
  return total;
}

function Mark({ text, q }: { text: string; q: string }) {
  const ws = words(q);
  if (!ws.length) return <>{text}</>;
  const re = new RegExp(`(${ws.map(esc).join("|")})`, "gi");
  return (
    <>
      {text.split(re).map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="rounded bg-brand-100 px-0.5 text-inherit dark:bg-brand-800">{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function Tile({ category }: { category: string }) {
  const def = CATEGORIES.find((c) => c.id === category);
  const Icon = ICONS[def?.icon ?? "settings"];
  return (
    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-tint text-link ring-1 ring-tintline">
      <Icon className="h-7 w-7" aria-hidden="true" />
    </span>
  );
}

function LinkList({ title, items }: { title: string; items: { label: string; onClick?: () => void; href?: string }[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, 5);
  const cls = "text-left text-sm text-link hover:text-link-hover hover:underline";
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-fg/60">{title}</h3>
      <ul className="mt-3 space-y-2">
        {shown.map((it) => (
          <li key={it.label}>
            {it.href ? (
              <Link href={it.href} className={cls}>{it.label}</Link>
            ) : (
              <button type="button" onClick={it.onClick} className={`${cls} min-h-9`}>{it.label}</button>
            )}
          </li>
        ))}
      </ul>
      {items.length > 5 && (
        <button type="button" aria-pressed={all} onClick={() => setAll(!all)} className="mt-2 min-h-9 text-sm font-semibold text-fg/70 hover:text-fg">
          {all ? "Show less" : "Show more"}
        </button>
      )}
    </div>
  );
}

export function IntegrationsDirectory() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [letter, setLetter] = useState("");
  const [kind, setKind] = useState("");
  const [sort, setSort] = useState<SortKey>("popular");
  const [limit, setLimit] = useState(PAGE);
  const [focus, setFocus] = useState(false);
  const results = useRef<HTMLDivElement>(null);
  const ready = useRef(false);

  // Read the address once on mount.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const c = p.get("category");
    const l = p.get("letter");
    const s = p.get("q");
    /* eslint-disable react-hooks/set-state-in-effect */
    if (s) setQ(s.slice(0, 80));
    if (c && CATEGORIES.some((x) => x.id === c)) setCategory(c);
    if (l && /^([A-Z]|0-9)$/.test(l)) setLetter(l);
    /* eslint-enable react-hooks/set-state-in-effect */
    ready.current = true;
  }, []);

  // Keep the address shareable.
  useEffect(() => {
    if (!ready.current) return;
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (category) p.set("category", category);
    if (letter) p.set("letter", letter);
    const s = p.toString();
    window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
  }, [q, category, letter]);

  const ws = useMemo(() => words(q), [q]);

  const base = useMemo(() => {
    return DIRECTORY.filter((d) => (!category || d.category === category) && (!letter || letterOf(d.name) === letter) && score(d, ws) >= 0);
  }, [category, letter, ws]);

  const filtered = useMemo(() => {
    const list = base.filter((d) => !kind || d.kind === kind);
    const by = (a: DirectoryItem, b: DirectoryItem) => {
      if (ws.length) {
        const r = score(b, ws) - score(a, ws);
        if (r) return r;
      }
      if (sort === "popular") return (a.popular ?? 99) - (b.popular ?? 99) || a.name.localeCompare(b.name);
      if (sort === "category") return categoryName(a.category).localeCompare(categoryName(b.category)) || a.name.localeCompare(b.name);
      return a.name.localeCompare(b.name);
    };
    return [...list].sort(by);
  }, [base, kind, ws, sort]);

  const suggestions = useMemo(() => (ws.length ? [...DIRECTORY].filter((d) => score(d, ws) >= 0).sort((a, b) => score(b, ws) - score(a, ws)).slice(0, 5) : []), [ws]);

  const topSearches = useMemo(() => TOP_SEARCH_CANDIDATES.filter((t) => DIRECTORY.some((d) => score(d, words(t)) >= 0)), []);

  const filtering = Boolean(q.trim() || category || letter || kind);
  const shown = filtered.slice(0, limit);
  const sortLabel = sort === "popular" ? "most popular" : sort === "az" ? "A to Z" : "category";
  const heading = category ? categoryName(category) : letter ? `Integrations starting with ${letter}` : "All integrations";

  const clear = () => {
    setQ("");
    setCategory("");
    setLetter("");
    setKind("");
    setLimit(PAGE);
  };
  const reset = () => setLimit(PAGE);
  const toResults = () => requestAnimationFrame(() => results.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }));
  const pickCategory = (id: string) => { setCategory(id); reset(); toResults(); };
  const pickSearch = (t: string) => { setQ(t); reset(); toResults(); };

  const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";

  return (
    <div className="mx-auto max-w-[98rem] px-4 pb-16 sm:px-6 lg:px-8">
      {/* Search */}
      <div role="search" className="relative">
        <label htmlFor="int-search" className="sr-only">Search integrations</label>
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-fg/50" aria-hidden="true" />
        <input
          id="int-search"
          type="search"
          value={q}
          autoComplete="off"
          maxLength={80}
          placeholder="Search integrations: Servexa, email, exports, AI…"
          onChange={(e) => { setQ(e.target.value); reset(); }}
          onFocus={() => setFocus(true)}
          onBlur={() => setTimeout(() => setFocus(false), 150)}
          onKeyDown={(e) => { if (e.key === "Escape") { setQ(""); reset(); } }}
          className={`h-14 w-full rounded-xl border border-black/15 bg-surface pl-12 pr-12 text-base text-fg placeholder:text-fg/50 ${ring}`}
        />
        {q && (
          <button type="button" aria-label="Clear search" onClick={() => { setQ(""); reset(); }} className={`absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-fg/60 hover:bg-black/5 ${ring}`}>
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
        {focus && suggestions.length > 0 && (
          <ul className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl border border-black/10 bg-surface shadow-lg">
            {suggestions.map((d) => (
              <li key={d.href}>
                <Link href={d.href} className="flex min-h-11 items-center justify-between gap-3 px-4 py-2 text-sm hover:bg-tint">
                  <span className="font-medium"><Mark text={d.name} q={q} /></span>
                  <span className="text-xs text-fg/60">{categoryName(d.category)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Type tabs */}
      <div role="tablist" aria-label="Integration type" className="mt-5 flex gap-2 overflow-x-auto pb-1">
        {["", ...KINDS].map((k) => {
          const n = k ? base.filter((d) => d.kind === k).length : base.length;
          const on = kind === k;
          return (
            <button key={k || "all"} type="button" role="tab" aria-selected={on} onClick={() => { setKind(k); reset(); }} className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold ${ring} ${on ? "border-brand-700 bg-brand-700 text-white" : "border-black/15 bg-surface text-fg hover:bg-tint"}`}>
              {k || "All"} <span className="opacity-70">({n})</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[15rem_1fr]">
        {/* Sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <fieldset>
            <legend className="text-sm font-semibold uppercase tracking-wider text-fg/60">Sort Integrations By</legend>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 lg:block lg:space-y-1">
              {([["popular", "Most Popular"], ["az", "A to Z"], ["category", "Category"]] as const).map(([v, l]) => (
                <label key={v} className="flex min-h-9 cursor-pointer items-center gap-2 text-sm">
                  <input type="radio" name="int-sort" checked={sort === v} onChange={() => { setSort(v); reset(); }} className="h-4 w-4 accent-brand-700" />
                  {l}
                </label>
              ))}
            </div>
          </fieldset>
          <h2 className="mt-6 text-sm font-semibold uppercase tracking-wider text-fg/60">Categories</h2>
          <ul className="mt-2 flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-1 lg:overflow-visible">
            {[{ id: "", name: "All Integrations", n: DIRECTORY.length }, ...CATEGORIES.map((c) => ({ id: c.id, name: c.name, n: categoryCount(c.id) }))].map((c) => {
              const on = category === c.id;
              return (
                <li key={c.id || "all"} className="shrink-0">
                  <button type="button" aria-current={on ? "true" : undefined} onClick={() => { setCategory(c.id); reset(); }} className={`flex min-h-10 w-full items-center justify-between gap-3 rounded-lg px-3 text-left text-sm ${ring} ${on ? "bg-tint font-semibold text-link" : "hover:bg-black/5"}`}>
                    <span>{c.name}</span>
                    <span className="text-xs opacity-70">{c.n}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Results */}
        <div ref={results} className="min-w-0 scroll-mt-24">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold">{heading}</h2>
            {filtering && (
              <button type="button" onClick={clear} className={`min-h-10 rounded-lg border border-black/15 px-4 text-sm font-semibold hover:bg-black/5 ${ring}`}>Clear filters</button>
            )}
          </div>
          <p aria-live="polite" className="mt-1 text-sm text-fg/70">
            {filtered.length ? `1 - ${shown.length} of ${filtered.length} integrations by ${sortLabel}` : "0 integrations"}
          </p>

          {filtered.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-black/20 p-8 text-center">
              <p className="font-semibold">No integrations match your search.</p>
              <p className="mt-1 text-sm text-fg/70">Try words such as email, export, support or AI.</p>
              <button type="button" onClick={clear} className={`mt-4 min-h-10 rounded-lg bg-brand-700 px-5 text-sm font-semibold text-white hover:bg-brand-800 ${ring}`}>Clear filters</button>
            </div>
          ) : (
            <ul className="mt-5 grid gap-4 xl:grid-cols-2">
              {shown.map((d) => (
                <li key={d.href}>
                  <Link href={d.href} className={`group flex h-full gap-4 rounded-2xl border border-black/10 bg-surface p-4 transition hover:border-brand-400 ${ring}`}>
                    <Tile category={d.category} />
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-semibold group-hover:text-link"><Mark text={d.name} q={q} /></span>
                        <span className="rounded-full bg-tint px-2 py-0.5 text-xs font-semibold text-link">{d.kind}</span>
                      </span>
                      <span className="mt-1 block text-sm text-fg/75"><Mark text={d.summary} q={q} /></span>
                      <span className="mt-2 block text-xs text-fg/55">{categoryName(d.category)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {filtered.length > shown.length && (
            <div className="mt-6 text-center">
              <button type="button" onClick={() => setLimit(limit + PAGE)} className={`min-h-11 rounded-lg border border-black/15 px-6 text-sm font-semibold hover:bg-black/5 ${ring}`}>
                Load more ({filtered.length - shown.length} left)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Something else */}
      <section className="mt-14" aria-labelledby="int-else">
        <h2 id="int-else" className="text-2xl font-bold">Looking for something else?</h2>
        <ul className="mt-4 grid overflow-hidden rounded-2xl border border-black/10 sm:grid-cols-2 lg:grid-cols-4">
          {STRIP.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <li key={s.title} className="border-b border-black/10 last:border-b-0 sm:border-r lg:border-b-0">
                <Link href={s.href} className={`flex h-full flex-col gap-1 p-5 hover:bg-tint ${ring}`}>
                  <Icon className="h-6 w-6 text-link" aria-hidden="true" />
                  <span className="font-semibold">{s.title}</span>
                  <span className="text-sm text-fg/70">{s.body}</span>
                  <span className="mt-1 text-sm font-semibold text-link">Go →</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* By title */}
      <section className="mt-14 text-center" aria-labelledby="int-letters">
        <h2 id="int-letters" className="text-2xl font-bold">Integrations by title</h2>
        <div className="mt-4 flex flex-wrap justify-center gap-1">
          {LETTERS.map((l) => {
            const ok = hasLetter(l);
            const on = letter === l;
            return (
              <button key={l} type="button" disabled={!ok} aria-pressed={on} onClick={() => { setLetter(on ? "" : l); reset(); if (!on) toResults(); }} className={`h-10 min-w-10 rounded-lg px-2 text-sm font-semibold ${ring} ${on ? "bg-brand-700 text-white" : ok ? "text-link hover:bg-tint" : "cursor-not-allowed text-fg/30"}`}>
                {l}
              </button>
            );
          })}
        </div>
      </section>

      {/* Link lists */}
      <section className="mt-14 grid gap-8 sm:grid-cols-3" aria-label="More ways to browse">
        {topSearches.length > 0 && <LinkList title="Top searches" items={topSearches.map((t) => ({ label: t, onClick: () => pickSearch(t) }))} />}
        <LinkList title="Popular integrations" items={POPULAR.map((d) => ({ label: d.name, href: d.href }))} />
        <LinkList title="Top integrations by category" items={CATEGORIES.map((c) => ({ label: c.name, onClick: () => pickCategory(c.id) }))} />
      </section>
    </div>
  );
}
