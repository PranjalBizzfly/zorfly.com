import type { ReactNode } from "react";
import type { PageContent } from "@/content/types";

export type Accent = { solid: string; soft: string; text: string; grad: string; stroke: string };

const ACCENTS: Accent[] = [
  { solid: "bg-brand-700", soft: "bg-brand-100 text-brand-800 dark:bg-brand-500/20 dark:text-brand-200", text: "text-brand-700 dark:text-brand-300", grad: "from-brand-400 to-brand-700", stroke: "stroke-brand-500" },
  { solid: "bg-sky-700", soft: "bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200", text: "text-sky-700 dark:text-sky-300", grad: "from-sky-400 to-sky-700", stroke: "stroke-sky-500" },
  { solid: "bg-violet-600", soft: "bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-200", text: "text-violet-700 dark:text-violet-300", grad: "from-violet-400 to-violet-700", stroke: "stroke-violet-500" },
  { solid: "bg-amber-700", soft: "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200", text: "text-amber-700 dark:text-amber-300", grad: "from-amber-300 to-amber-600", stroke: "stroke-amber-500" },
  { solid: "bg-rose-600", soft: "bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200", text: "text-rose-700 dark:text-rose-300", grad: "from-rose-400 to-rose-700", stroke: "stroke-rose-500" },
  { solid: "bg-emerald-700", soft: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200", text: "text-emerald-700 dark:text-emerald-300", grad: "from-emerald-400 to-emerald-700", stroke: "stroke-emerald-500" },
];

export type Ctx = {
  h: number;
  a: Accent;
  title: string;
  /** Page derived strings in Title Case. */
  t: string[];
  /** Deterministic integer in [0, n) for slot i. */
  r: (i: number, n: number) => number;
  /** Page derived text for slot i. */
  tx: (i: number) => string;
  /** Deterministic number in [min, max]. */
  n: (i: number, min: number, max: number) => number;
};

export function toTitle(s: string): string {
  return s
    .replace(/[–—]/g, " ")
    .replace(/\s+-\s+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function makeCtx(category: string, page: PageContent): Ctx {
  const h = hash(`${category}/${page.slug}`);
  const raw: string[] = [page.title];
  for (const b of page.blocks) {
    raw.push(b.heading);
    if (b.type === "cards") b.items.forEach((i) => raw.push(i.title));
    if (b.type === "steps") b.steps.forEach((i) => raw.push(i.title));
    if (b.type === "checklist") b.items.forEach((i) => raw.push(i.length > 40 ? i.slice(0, 40).replace(/\s+\S*$/, "") : i));
    if (b.type === "table") b.columns.forEach((i) => raw.push(i));
  }
  const t = Array.from(new Set(raw.map(toTitle).filter(Boolean)));
  if (t.length < 4) ["Overview", "Details", "Next Steps", "Summary"].forEach((x) => t.push(x));
  const r = (i: number, n: number) => (Math.imul(h ^ Math.imul(i + 1, 2654435761), 2246822519) >>> 7) % n;
  return {
    h,
    a: ACCENTS[h % ACCENTS.length],
    title: toTitle(page.title),
    t,
    r,
    tx: (i) => t[(i + (h % t.length)) % t.length],
    n: (i, min, max) => min + r(i + 50, max - min + 1),
  };
}

export const LINE = "bg-slate-200 dark:bg-white/10";
export const MUTED = "text-slate-500 dark:text-slate-400";
export const BOX = "rounded-lg border border-slate-200 bg-slate-50 shadow-[0_1px_2px_rgba(15,23,42,.05)] dark:border-white/10 dark:bg-white/5 dark:shadow-none";
export const HEAD = "text-slate-900 dark:text-white";

export function Frame({ tab, c, children, chip, tag = "Illustrative Example" }: { tab: string; c: Ctx; children: ReactNode; chip?: ReactNode; tag?: string }) {
  return (
    <div className="mk relative mx-auto w-full max-w-[520px] pb-6" aria-hidden="true">
      <div className="mk-stage">
      {/* Stacked glass layers behind the window give real depth */}
      <div className="mk-layer mk-layer-2" />
      <div className="mk-layer mk-layer-1" />
      <div className={`mk-glow absolute -inset-1 rounded-3xl bg-linear-to-br ${c.a.grad} opacity-30 blur-xl`} />
      <div className="mk-floor" />
      <div className="mk-win relative overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-2xl ring-1 ring-black/5 dark:border-white/10 dark:bg-[#0e1c1d] dark:text-slate-200">
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2 dark:border-white/10 dark:bg-white/5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
            <svg viewBox="0 0 16 16" className="h-2.5 w-2.5 shrink-0 opacity-60" fill="currentColor"><path d="M8 1a3.5 3.5 0 0 0-3.5 3.5V6H4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-.5V4.5A3.5 3.5 0 0 0 8 1Zm2 5H6V4.5a2 2 0 1 1 4 0V6Z" /></svg>
            <span className="truncate">{tab}</span>
          </span>
          <span className={`hidden shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold sm:inline-flex ${c.a.soft}`}>
            <span className={`mk-live h-1.5 w-1.5 rounded-full ${c.a.solid}`} />{tag}
          </span>
        </div>
        <div className="relative">
          <div className="h-[250px] overflow-hidden p-3 text-[11px] leading-tight sm:h-[300px] sm:p-4 sm:text-xs">{children}</div>
          {/* Soft fade so cropped content looks intentional */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-white to-transparent dark:from-[#0e1c1d]" />
        </div>
          <div className="mk-sheen" />
      </div>
      {chip && (
        <div className={`mk-chip absolute -bottom-0 right-2 flex max-w-[70%] items-center gap-1.5 rounded-xl bg-linear-to-br ${c.a.grad} px-3 py-2 text-[11px] font-semibold text-white shadow-xl ring-1 ring-white/30 sm:-right-3`}>
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/90" />{chip}
        </div>
      )}
      </div>
    </div>
  );
}

export function Bar({ w, cls = "" }: { w: number; cls?: string }) {
  return <div className={`h-2 rounded-full ${LINE} ${cls}`} style={{ width: `${w}%` }} />;
}

export function Fill({ w, c, h = "h-2" }: { w: number; c: Ctx; h?: string }) {
  return (
    <div className={`${h} w-full rounded-full ${LINE}`}>
      <div className={`mk-grow ${h} rounded-full ${c.a.solid}`} style={{ width: `${w}%` }} />
    </div>
  );
}

export function Pill({ children, cls }: { children: ReactNode; cls: string }) {
  return <span className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${cls}`}>{children}</span>;
}

export function Avatar({ l, c, i = 0 }: { l: string; c: Ctx; i?: number }) {
  const cols = ["bg-brand-700", "bg-sky-700", "bg-violet-700", "bg-amber-700", "bg-rose-700", "bg-emerald-700"];
  return <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ring-2 ring-white dark:ring-[#0e1c1d] ${cols[(c.h + i) % cols.length]}`}>{l}</span>;
}

export function Spark({ vals, c, h = 40 }: { vals: number[]; c: Ctx; h?: number }) {
  const max = Math.max(...vals), min = Math.min(...vals);
  const pts = vals.map((v, i) => `${(i / (vals.length - 1)) * 100},${28 - ((v - min) / (max - min || 1)) * 26}`).join(" ");
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="w-full" style={{ height: h }}>
      <polyline points={`0,30 ${pts} 100,30`} className={`${c.a.stroke} fill-current opacity-10 ${c.a.text}`} strokeWidth="0" />
      <polyline points={pts} fill="none" className={c.a.stroke} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return <p className={`text-[11px] font-semibold uppercase tracking-wider ${MUTED}`}>{children}</p>;
}

export function Check({ on, c }: { on: boolean; c: Ctx }) {
  return (
    <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${on ? `${c.a.solid} text-white` : `${LINE} ${MUTED}`}`}>{on ? "✓" : ""}</span>
  );
}
