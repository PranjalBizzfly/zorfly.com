"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, FileSearch, ImageIcon, Layers, Users } from "lucide-react";

const ICONS = { layers: Layers, search: FileSearch, image: ImageIcon, users: Users };

export type StatItem = {
  n: number;
  label: string;
  note: string;
  icon: keyof typeof ICONS;
  items: string[];
  href: string;
  cta: string;
};

/** Counts up from zero once the card scrolls into view (the final number shows straight away if motion is reduced). */
function useCount(target: number, run: boolean) {
  const [v, setV] = useState(target);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const dur = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target]);
  return v;
}

function Card({ s, i }: { s: StatItem; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const v = useCount(s.n, seen);
  const Icon = ICONS[s.icon];
  return (
    <li ref={ref} className={`sb-card${seen ? " sb-on" : ""}`} style={{ ["--i" as string]: i }}>
      <div className="sb-top">
        <span className="sb-ic"><Icon aria-hidden="true" /></span>
        <span className="sb-dots" aria-hidden="true">
          {Array.from({ length: s.n }, (_, k) => <i key={k} style={{ ["--k" as string]: k }} />)}
        </span>
      </div>
      <div className="sb-num" aria-label={String(s.n)}>
        <span aria-hidden="true">{String(v)}</span>
      </div>
      <h3 className="sb-label">{s.label}</h3>
      <p className="sb-note">{s.note}</p>
      <ul className="sb-chips">
        {s.items.map((t) => <li key={t}>{t}</li>)}
      </ul>
      <Link href={s.href} className="sb-link">
        {s.cta} <ArrowRight aria-hidden="true" />
      </Link>
    </li>
  );
}

export function StatsBand({ stats }: { stats: StatItem[] }) {
  return (
    <ul className="sb-grid">
      {stats.map((s, i) => <Card key={s.label} s={s} i={i} />)}
    </ul>
  );
}
