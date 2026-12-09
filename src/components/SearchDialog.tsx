"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { ArrowRight, LayoutGrid, Search } from "lucide-react";
import { EXPLORE_ALL_HREF } from "@/lib/explore";
import { routeFor } from "@/lib/routes";

type Row = [title: string, href: string, section: string, description: string];

let cache: Row[] | null = null;

/** Quick links shown before anything is typed. */
const START_HERE: { title: string; href: string }[] = [
  { title: "Mistake Finding Assessments", href: routeFor("mistake-finding", "overview") },
  { title: "Question Bank & Test Builder", href: routeFor("question-bank-test-builder", "overview") },
  { title: "Webcam Proctoring", href: routeFor("proctoring", "overview") },
  { title: "Recruitment Drives", href: routeFor("recruitment", "overview") },
  { title: "Reporting & Analytics", href: routeFor("reporting", "overview") },
  { title: "Sales", href: routeFor("contact", "sales") },
];

/** Header search: a pill button (opens with Ctrl/Cmd+K or /) and a dialog that searches every page. */
export function SearchButton() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<Row[]>(cache ?? []);
  const [state, setState] = useState<"idle" | "loading" | "error">(cache ? "idle" : "idle");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement)?.tagName ?? "") && !(e.target as HTMLElement)?.isContentEditable) {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    input.current?.focus();
    const b = btn.current;
    if (!cache) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState("loading");
      fetch("/search-index.json")
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((d: Row[]) => {
          cache = d;
          setRows(d);
          setState("idle");
        })
        .catch(() => setState("error"));
    }
    return () => {
      document.body.style.overflow = prev;
      b?.focus();
    };
  }, [open]);

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/s+/).filter(Boolean);
    if (!terms.length) return [];
    return rows
      .map((r) => {
        const title = r[0].toLowerCase();
        const hay = `${title} ${r[2].toLowerCase()} ${r[3].toLowerCase()}`;
        if (!terms.every((t) => hay.includes(t))) return null;
        const score = terms.reduce((s, t) => s + (title.startsWith(t) ? 6 : title.includes(t) ? 4 : 1), 0);
        return { r, score };
      })
      .filter((x): x is { r: Row; score: number } => x !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 30)
      .map((x) => x.r);
  }, [q, rows]);

  const close = () => setOpen(false);
  const list: { title: string; href: string; note?: string }[] = q
    ? results.map((r) => ({ title: r[0], href: r[1], note: `${r[2]} · ${r[3]}` }))
    : START_HERE;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, Math.max(list.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && list[active]) {
      e.preventDefault();
      close();
      router.push(list[active].href);
    }
  };

  return (
    <>
      <button ref={btn} type="button" className="hdr-search" aria-label="Search pages" onClick={() => setOpen(true)}>
        <Search aria-hidden="true" />
        <span className="hdr-search-text">Search</span>
        <kbd className="hdr-search-key">/</kbd>
      </button>
      {open &&
        createPortal(
          <div className="fixed inset-0 z-[200] flex items-start justify-center px-3 pt-[10vh]" role="dialog" aria-modal="true" aria-label="Search pages">
            <button type="button" aria-label="Close search" tabIndex={-1} onClick={close} className="absolute inset-0 h-full w-full cursor-default bg-black/55 backdrop-blur-sm" />
            <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-lg)]" onKeyDown={onKeyDown}>
              <div className="sd-bar">
                <Search className="h-5 w-5 shrink-0 text-[var(--ink-mute)]" aria-hidden="true" />
                <input
                  ref={input}
                  type="search"
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setActive(0);
                  }}
                  placeholder="Search features, solutions, guides..."
                  aria-label="Search pages"
                  autoComplete="off"
                />
                <button type="button" className="sd-esc" onClick={close} aria-label="Close search">
                  Esc
                </button>
              </div>
              <div className="sd-scroll" aria-live="polite">
                {!q && (
                  <div className="sd-start">
                    <p className="sd-start-h">Start Here</p>
                    <ul>
                      {START_HERE.map((r, i) => (
                        <li key={r.href}>
                          <Link href={r.href} onClick={close} className="sd-start-row" aria-selected={active === i} onMouseEnter={() => setActive(i)}>
                            <span>{r.title}</span>
                            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <p className="sd-hint">
                      {state === "error" ? "Search could not be loaded. Please try again." : "Type to search every page on the site. Use ↑ ↓ to move, Enter to open."}
                    </p>
                  </div>
                )}
                {q && (
                  <div className="sd-start">
                    <p className="sd-start-h">
                      {state === "loading" ? "Loading pages…" : `${results.length} result${results.length === 1 ? "" : "s"}`}
                    </p>
                    <ul>
                      {results.map((r, i) => (
                        <li key={r[1]}>
                          <Link href={r[1]} onClick={close} className="sd-start-row" aria-selected={active === i} onMouseEnter={() => setActive(i)}>
                            <span className="min-w-0">
                              <span className="block truncate">{r[0]}</span>
                              <span className="block truncate text-xs font-normal text-[var(--ink-mute)]">{r[2]} · {r[3]}</span>
                            </span>
                            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <div className="sd-foot">
                <Link href={EXPLORE_ALL_HREF} onClick={close} className="sd-explore">
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                  <b>Explore All Pages</b>
                  <span className="ml-auto inline-flex items-center gap-1.5">
                    {rows.length ? `${rows.length} Pages` : "All Pages"}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
