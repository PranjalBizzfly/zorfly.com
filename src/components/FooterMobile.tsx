"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, LogIn, X } from "lucide-react";

const DESKTOP = "(min-width: 768px)";

/**
 * Mobile footer behaviour. Link groups are <details> that are open in the server HTML (so desktop and no-JS stay
 * fully visible). On phones this collapses them into an accordion; on desktop it stops the headings from toggling.
 */
export function FooterAccordions() {
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const all = () => document.querySelectorAll<HTMLDetailsElement>(".site-footer details.foot-acc");
    const follow = () => {
      document.querySelectorAll<HTMLElement>(".site-footer .foot-cont").forEach((el) => {
        const head = Array.from(document.querySelectorAll<HTMLElement>(".site-footer nav[data-group]")).find((n) => n.dataset.group === el.dataset.group && !n.classList.contains("foot-cont"));
        const open = head?.querySelector<HTMLDetailsElement>("details")?.open ?? true;
        el.style.display = mq.matches || open ? "" : "none";
      });
    };
    const sync = () => { all().forEach((d) => { d.open = mq.matches || Boolean(d.closest(".foot-cont")); }); follow(); };
    sync();
    document.addEventListener("toggle", follow, true);
    mq.addEventListener("change", sync);
    const onClick = (e: MouseEvent) => {
      if (!mq.matches) return;
      const t = e.target as Element;
      if (t.closest(".foot-acc > summary") && !t.closest("a")) e.preventDefault();
    };
    document.addEventListener("click", onClick);
    return () => {
      mq.removeEventListener("change", sync);
      document.removeEventListener("click", onClick);
      document.removeEventListener("toggle", follow, true);
    };
  }, []);
  return null;
}

/** Sticky bottom action bar for phones, dismissible. */
export function MobileActionBar({ demoHref, signInHref }: { demoHref: string; signInHref: string }) {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    document.documentElement.classList.toggle("has-mbar", open);
    return () => document.documentElement.classList.remove("has-mbar");
  }, [open]);
  if (!open) return null;
  return (
    <div className="mbar" role="region" aria-label="Quick actions">
      <a href={signInHref} className="mbar-ghost"><LogIn aria-hidden="true" /> Sign In</a>
      <Link href={demoHref} className="mbar-main">Request A Demo <ArrowRight aria-hidden="true" /></Link>
      <button type="button" className="mbar-x" aria-label="Close quick actions" onClick={() => setOpen(false)}>
        <X aria-hidden="true" />
      </button>
    </div>
  );
}
