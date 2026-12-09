"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BarChart3, Camera, CheckCircle2, ClipboardCheck, FileText, ImageIcon, Library, Route, ShieldCheck, Video } from "lucide-react";

type Tab = { id: string; icon: typeof Camera; title: string; text: string };

const TABS: Tab[] = [
  { id: "build", icon: ClipboardCheck, title: "Build The Test", text: "Draw questions from the shared question bank and assemble a test in the test builder, from multiple choice to image, document and video fault finding." },
  { id: "proctor", icon: Camera, title: "Proctor It", text: "Deliver the assessment with webcam proctoring and anti-cheating controls, for employees and for recruitment candidates." },
  { id: "score", icon: BarChart3, title: "Score And Review", text: "Automated scoring, results and reviews, with retakes where you allow them, so every attempt can be understood." },
  { id: "learn", icon: Route, title: "Close The Gaps", text: "Capability gaps point people to targeted learning materials and learning paths, then results and certificates close the loop." },
];

function Row({ icon: Icon, label, badge, d }: { icon: typeof Camera; label: string; badge?: string; d: string }) {
  return (
    <div className="mk-row" style={{ "--d": d } as React.CSSProperties}>
      <Icon className="mk-tick h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="font-semibold">{label}</span>
      <span className="mk-bar" />
      {badge && <span className="mk-badge is-ok">{badge}</span>}
    </div>
  );
}

function Mock({ id }: { id: string }) {
  if (id === "build")
    return (
      <div className="mk-card">
        <div className="mk-head"><Library className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" /> Test Builder</div>
        <Row icon={CheckCircle2} label="Multiple Choice" d=".05s" badge="Added" />
        <Row icon={ImageIcon} label="Image Fault Finding" d=".12s" badge="Added" />
        <Row icon={FileText} label="Document Fault Finding" d=".19s" badge="Added" />
        <Row icon={Video} label="Video Fault Finding" d=".26s" badge="Added" />
      </div>
    );
  if (id === "proctor")
    return (
      <div className="mk-card">
        <div className="mk-head"><Camera className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" /> Proctored Session</div>
        <div className="mk-drop">
          <span className="mk-drop-ic"><Camera className="h-5 w-5" aria-hidden="true" /></span>
          <span><b>Webcam Proctoring</b><br /><span className="text-xs text-[var(--ink-mute)]">Camera on while the test runs</span></span>
        </div>
        <Row icon={ShieldCheck} label="Anti-Cheating Controls" d=".12s" badge="On" />
      </div>
    );
  if (id === "score")
    return (
      <div className="mk-card">
        <div className="mk-head"><BarChart3 className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" /> Results</div>
        <Row icon={CheckCircle2} label="Automated Scoring" d=".05s" badge="Done" />
        <Row icon={FileText} label="Review Answers" d=".12s" badge="Open" />
        <Row icon={ClipboardCheck} label="Retake If Allowed" d=".19s" />
        <div className="mk-bars grid h-16 grid-flow-col items-end gap-2 pt-2" aria-hidden="true">
          {[40, 70, 55, 85, 62].map((h, i) => (
            <i key={i} style={{ height: `${h}%`, "--d": `${0.05 * i}s`, background: "var(--brand)", borderRadius: 6, opacity: 0.85 } as React.CSSProperties} />
          ))}
        </div>
      </div>
    );
  return (
    <div className="mk-card">
      <div className="mk-head"><Route className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" /> Learning Path</div>
      <Row icon={ShieldCheck} label="Capability Gap Found" d=".05s" badge="Gap" />
      <Row icon={Library} label="Targeted Learning Material" d=".12s" />
      <Row icon={ClipboardCheck} label="Graded Learning Test" d=".19s" />
      <Row icon={CheckCircle2} label="Certificate" d=".26s" badge="Issued" />
    </div>
  );
}

/** Tabbed product walkthrough (auto-advances, pauses on hover or focus, and stops for reduced motion). */
export function ProductTour() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % TABS.length), 6500);
    return () => clearInterval(t);
  }, [paused]);

  const onKey = useCallback((e: React.KeyboardEvent, idx: number) => {
    const to = e.key === "ArrowDown" || e.key === "ArrowRight" ? (idx + 1) % TABS.length : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (idx + TABS.length - 1) % TABS.length : null;
    if (to === null) return;
    e.preventDefault();
    setI(to);
    refs.current[to]?.focus();
  }, []);

  return (
    <div
      className="grid items-center gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div role="tablist" aria-label="Product walkthrough" aria-orientation="vertical" className="grid gap-2">
        {TABS.map((t, n) => (
          <button
            key={t.id}
            ref={(el) => { refs.current[n] = el; }}
            id={`tour-tab-${t.id}`}
            role="tab"
            type="button"
            aria-selected={i === n}
            aria-controls="tour-panel"
            tabIndex={i === n ? 0 : -1}
            className="in-tab"
            onClick={() => setI(n)}
            onKeyDown={(e) => onKey(e, n)}
          >
            <span className="in-tab-ic"><t.icon className="h-5 w-5" aria-hidden="true" /></span>
            <span>
              <span className="block font-bold">{t.title}</span>
              <span className="in-tab-text">{t.text}</span>
            </span>
          </button>
        ))}
      </div>
      <div id="tour-panel" role="tabpanel" aria-labelledby={`tour-tab-${TABS[i].id}`} className="mk-stage">
        <div className="mk-swap" key={TABS[i].id}>
          <Mock id={TABS[i].id} />
        </div>
        <p className="absolute bottom-3 left-0 right-0 text-center text-xs text-[var(--ink-mute)]">Illustrative example. No real data.</p>
      </div>
    </div>
  );
}
