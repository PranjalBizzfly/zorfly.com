"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { TestMock } from "./Mockups";

// Shown once per browser session. Closing it reveals the /zorfly page underneath.
const KEY = "zorfly-promo-dismissed";
const EASE = [0.22, 1, 0.36, 1] as const;

export function PromoPopup({ onExplore }: { onExplore: () => void }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    if (seen) return;
    const t = window.setTimeout(() => {
      lastFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    }, 700);
    return () => window.clearTimeout(t);
  }, []);

  const close = useCallback(() => {
    try { sessionStorage.setItem(KEY, "1"); } catch {}
    setOpen(false);
    lastFocus.current?.focus?.();
  }, []);

  // Scroll lock, Escape to close, focus trap.
  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const f = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab" || !cardRef.current) return;
      const items = cardRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(f);
    };
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="l7-pop-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.01 : 0.3 }}
          onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}
        >
          <motion.div
            ref={cardRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="l7-pop-title"
            aria-describedby="l7-pop-desc"
            className="l7-pop"
            initial={{ opacity: 0, y: reduced ? 0 : 28, scale: reduced ? 1 : 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduced ? 0 : 16, scale: reduced ? 1 : 0.98 }}
            transition={{ duration: reduced ? 0.01 : 0.5, ease: EASE }}
          >
            <button ref={closeRef} type="button" className="l7-pop-close" onClick={close} aria-label="Close and view the Zorfly page">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>

            <div className="l7-pop-visual" aria-hidden="true">
              <div className="l7-pop-glow" />
              <div className="l7-pop-shot">
                <div className="l7-chrome"><i /><i /><i /><span>Zorfly · Mistake finding</span></div>
                <TestMock />
              </div>
              <div className="l7-pop-chip l7-pop-chip-a"><b>Grammar</b> · Spelling · Formatting</div>
              <div className="l7-pop-chip l7-pop-chip-b"><span className="l7-dot" /> Webcam proctoring</div>
            </div>

            <div className="l7-pop-body">
              <div className="l7-pop-brand">
                <span className="l7-mark">Z</span>
                <span>Zorfly</span>
                <em>Mistake Finding Assessments</em>
              </div>
              <h2 id="l7-pop-title" className="l7-pop-title">
                Find workplace mistakes <span className="l3-accent">before they cost you.</span>
              </h2>
              <p id="l7-pop-desc" className="l7-pop-desc">
                Zorfly is a multi-tenant platform for assessing, training and recruiting talent. Test grammar, spelling, formatting and
                attention to detail, then close the gaps with targeted learning.
              </p>
              <ul className="l7-pop-points">
                <li>Mistake finding tests</li>
                <li>Webcam proctoring</li>
                <li>Automated scoring</li>
              </ul>
              <div className="l7-pop-actions">
                <button type="button" className="l7-btn l7-btn-primary" onClick={() => { close(); onExplore(); }}>
                  Explore Zorfly
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </button>
                <Link className="l7-btn l7-btn-ghost" href="/company/request-a-demo" onClick={() => { try { sessionStorage.setItem(KEY, "1"); } catch {} }}>
                  Request a Demo
                </Link>
              </div>
              <p className="l7-pop-note">Close to view the full page</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
