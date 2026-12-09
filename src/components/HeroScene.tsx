"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, CheckCircle2, FileText, ShieldCheck, Sparkles } from "lucide-react";

const FIXES = [
  { wrong: "recieved", right: "received", kind: "Spelling" },
  { wrong: "fryday", right: "Friday", kind: "Spelling" },
  { wrong: "Their is", right: "There is", kind: "Grammar" },
];

/** 3D hero: a tilting stack of glass cards that follows the pointer. All content is an illustrative sample. */
export function HeroScene() {
  const stage = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0); // 0..3 mistakes corrected, loops

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(FIXES.length); // eslint-disable-line react-hooks/set-state-in-effect
      return;
    }
    const t = setInterval(() => setStep((s) => (s + 1) % (FIXES.length + 2)), 1600);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--ry", `${(-12 + x * 16).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(6 - y * 12).toFixed(2)}deg`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const fixed = (i: number) => step > i;
  const word = (i: number) => (fixed(i) ? FIXES[i].right : FIXES[i].wrong);

  return (
    <figure className="hs m-0" aria-label="Illustration of a mistake finding test with sample text. Illustrative example, not real data.">
      <div className="hs-orb hs-orb-a" aria-hidden="true" />
      <div className="hs-orb hs-orb-b" aria-hidden="true" />
      <div className="hs-stage" ref={stage}>
        <div className="hs-plate hs-plate-2" aria-hidden="true" />
        <div className="hs-plate hs-plate-1" aria-hidden="true" />

        <div className="hs-win">
          <div className="hs-bar">
            <span className="hs-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="hs-title"><FileText className="h-4 w-4" aria-hidden="true" /> Find The Mistakes</span>
            <span className="hs-live"><i /> Illustrative</span>
          </div>
          <div className="hs-body">
            <p className="hs-text">
              Please send the <span className={`hs-mark ${fixed(0) ? "is-fixed" : ""}`}>{word(0)}</span> invoices to the
              finance team by <span className={`hs-mark ${fixed(1) ? "is-fixed" : ""}`}>{word(1)}</span>.{" "}
              <span className={`hs-mark ${fixed(2) ? "is-fixed" : ""}`}>{word(2)}</span> no need to attach the draft.
            </p>
            <div className="hs-prog" aria-hidden="true">
              <span>Mistakes marked</span>
              <b>{Math.min(step, FIXES.length)} / {FIXES.length}</b>
              <div className="hs-track"><i style={{ width: `${(Math.min(step, FIXES.length) / FIXES.length) * 100}%` }} /></div>
            </div>
            <div className="hs-tiles">
              {["Spelling", "Grammar", "Formatting"].map((k) => (
                <span key={k} className="hs-tile"><b>{k}</b><em>Marked</em></span>
              ))}
            </div>
          </div>
          <div className="hs-sheen" aria-hidden="true" />
        </div>

        <div className="hs-float hs-float-a">
          <span className="hs-ic"><Camera className="h-4 w-4" aria-hidden="true" /></span>
          <span><b>Webcam Proctoring</b><em>On</em></span>
        </div>
        <div className="hs-float hs-float-b">
          <span className="hs-ic"><CheckCircle2 className="h-4 w-4" aria-hidden="true" /></span>
          <span><b>Automated Scoring</b><em>Ready</em></span>
        </div>
        <div className="hs-float hs-float-c">
          <span className="hs-ic"><ShieldCheck className="h-4 w-4" aria-hidden="true" /></span>
          <span><b>Isolated Workspace</b><em>Per company</em></span>
        </div>
        <div className="hs-float hs-float-d">
          <span className="hs-ic"><Sparkles className="h-4 w-4" aria-hidden="true" /></span>
          <span><b>Targeted Learning</b><em>Close the gaps</em></span>
        </div>
      </div>
      <figcaption className="hs-cap">Illustrative example. No real data.</figcaption>
    </figure>
  );
}
