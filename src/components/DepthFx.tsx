"use client";
import { useEffect } from "react";

/** Cards that tilt in 3D under the pointer. Matched inside <main> only. */
const CARD =
  'main :is(.ben-card,.sb-card,.ba-card,.ba-aud,.ba-cat,.step-card,.team-card,.uc-item,.mini-card,.role-card,.show-card,.mk-card,.hr-tile,.l3-aud,[class*="rounded-2xl"][class*="shadow-sm"],a.block.h-full[class*="rounded-2xl"])';
const SECTION = "main section";
const MAX = 7; // degrees

/** Adds depth classes once, then tilts the card under the pointer with a single delegated listener. */
export function DepthFx() {
  useEffect(() => {
    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    const mark = () => document.querySelectorAll<HTMLElement>(CARD).forEach((el) => el.classList.add("d-card"));
    mark();
    const mo = new MutationObserver(mark);
    mo.observe(document.body, { childList: true, subtree: true });
    if (calm) return () => mo.disconnect();

    // Sections: below-the-fold ones swing in from depth, then every section leans gently as it scrolls past.
    const secs = Array.from(document.querySelectorAll<HTMLElement>(SECTION)).filter((s) => !s.parentElement?.closest('main section'));
    const vh = window.innerHeight;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { const t = e.target as HTMLElement; t.classList.add('d-in'); setTimeout(() => t.classList.add('d-set'), 950); io.unobserve(t); } }),
      { threshold: 0.08 },
    );
    secs.forEach((s) => {
      s.classList.add('d-sec');
      if (s.getBoundingClientRect().top < vh * 0.9) s.classList.add('d-in', 'd-set');
      else io.observe(s);
    });
    let sraf = 0;
    const lean = () => {
      sraf = 0;
      for (const s of secs) {
        if (!s.classList.contains('d-set')) continue;
        const r = s.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const k = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
        s.style.setProperty('--sx', (k * -2.2).toFixed(2) + 'deg');
      }
    };
    const onScroll = () => { if (!sraf) sraf = requestAnimationFrame(lean); };
    window.addEventListener('scroll', onScroll, { passive: true });
    lean();
    if (!fine) return () => { mo.disconnect(); io.disconnect(); window.removeEventListener('scroll', onScroll); };

    let cur: HTMLElement | null = null;
    let raf = 0;
    const reset = (el: HTMLElement | null) => {
      if (!el) return;
      el.classList.remove("d-live");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    const move = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.(CARD) as HTMLElement | null;
      if (el !== cur) { reset(cur); cur = el; }
      if (!el) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.classList.add("d-live");
        el.style.setProperty("--ry", `${(px * MAX * 2).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-py * MAX * 2).toFixed(2)}deg`);
      });
    };
    const leave = () => { reset(cur); cur = null; };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      mo.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
