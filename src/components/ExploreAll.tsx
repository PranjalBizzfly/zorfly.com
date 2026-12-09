"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronDown, ChevronRight, Search } from "lucide-react";

export type DirectorySection = { name: string; links: { title: string; href: string; external?: boolean }[] };

/** The all-pages directory: search box, section chips, and a collapsible list for every section. */
export function ExploreAll({ sections }: { sections: DirectorySection[] }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState("All");
  const [closed, setClosed] = useState<Set<string>>(new Set());

  const total = sections.reduce((n, s) => n + s.links.length, 0);

  const shown = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return sections
      .filter((s) => active === "All" || s.name === active)
      .map((s) => ({
        ...s,
        links: terms.length ? s.links.filter((l) => terms.every((t) => l.title.toLowerCase().includes(t) || s.name.toLowerCase().includes(t))) : s.links,
      }))
      .filter((s) => s.links.length > 0);
  }, [sections, q, active]);

  const shownCount = shown.reduce((n, s) => n + s.links.length, 0);
  const allClosed = shown.length > 0 && shown.every((s) => closed.has(s.name));

  const toggle = (name: string) =>
    setClosed((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });

  return (
    <>
      <section className="border-b border-[var(--line)] bg-[var(--bg)]">
        <div className="mx-auto max-w-[var(--maxw)] px-5 pb-14 pt-10 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-sm text-[var(--ink-mute)]">
            <Link href="/" className="hover:text-[var(--ink)]">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[var(--ink)]">Explore All Pages</span>
          </nav>
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[var(--brand)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" aria-hidden="true" />
            Directory
          </p>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-6xl">Every Page, In One Place</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--ink-soft)]">
            {total} pages across {sections.length} sections. Filter by section, or type to find a page by name.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[var(--maxw)] px-5 py-10 sm:px-8">
        <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex min-w-0 flex-1 items-center gap-3 rounded-full border border-[var(--line)] bg-[var(--bg)] px-5 py-3.5 focus-within:border-[var(--brand)]">
              <Search className="h-5 w-5 shrink-0 text-[var(--ink-mute)]" aria-hidden="true" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search pages..."
                aria-label="Search pages"
                className="min-w-0 flex-1 bg-transparent text-base text-[var(--ink)] outline-none placeholder:text-[var(--ink-mute)]"
              />
            </label>
            <span className="text-sm font-bold uppercase tracking-widest text-[var(--ink)]">{shownCount} Pages</span>
            <button
              type="button"
              onClick={() => setClosed(allClosed ? new Set() : new Set(shown.map((s) => s.name)))}
              className="border-b-2 border-[var(--brand)] pb-0.5 text-sm font-bold text-[var(--ink)]"
            >
              {allClosed ? "Expand All" : "Collapse All"}
            </button>
          </div>

          <div className="mt-5 flex flex-wrap gap-3" role="group" aria-label="Filter by section">
            {[{ name: "All", n: total }, ...sections.map((s) => ({ name: s.name, n: s.links.length }))].map((c) => (
              <button
                key={c.name}
                type="button"
                aria-pressed={active === c.name}
                onClick={() => setActive(c.name)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition ${
                  active === c.name
                    ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--ink)]"
                    : "border-[var(--line)] text-[var(--ink)] hover:border-[var(--brand)]"
                }`}
              >
                {c.name}
                <span className="text-xs font-semibold text-[var(--ink-mute)]">{c.n}</span>
              </button>
            ))}
          </div>
        </div>

        {shown.length === 0 && (
          <p className="mt-10 text-[var(--ink-soft)]">No pages match “{q}”. Try a different word, or choose All.</p>
        )}

        <div className="mt-12 space-y-14">
          {shown.map((s) => {
            const isClosed = closed.has(s.name);
            return (
              <section key={s.name} aria-label={s.name}>
                <div className="flex items-end justify-between border-b border-[var(--line)] pb-4">
                  <h2 className="relative pb-3 text-4xl font-extrabold tracking-tight text-[var(--ink)]">
                    {s.name}
                    <span className="absolute bottom-0 left-0 h-[3px] w-12 rounded bg-[var(--brand)]" aria-hidden="true" />
                  </h2>
                  <button
                    type="button"
                    onClick={() => toggle(s.name)}
                    aria-expanded={!isClosed}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--ink)]"
                  >
                    {s.links.length} {s.links.length === 1 ? "Page" : "Pages"}
                    <ChevronDown className={`h-4 w-4 transition-transform ${isClosed ? "" : "rotate-180"}`} aria-hidden="true" />
                  </button>
                </div>
                {!isClosed && (
                  <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                    {s.links.map((l) => (
                      <li key={l.href}>
                        {l.external ? (
                          <a href={l.href} target="_blank" rel="noopener" className="block py-3.5 text-lg font-bold text-[var(--ink)] hover:text-[var(--brand)]">{l.title}</a>
                        ) : (
                          <Link href={l.href} className="block py-3.5 text-lg font-bold text-[var(--ink)] hover:text-[var(--brand)]">{l.title}</Link>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      </section>
    </>
  );
}
