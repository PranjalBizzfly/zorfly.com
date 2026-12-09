"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Every page opens at its hero. The router already scrolls to the top on navigation, but with global smooth
 * scrolling it can stop part way, so this jumps to the top instantly whenever the page changes.
 * Links that point at a section (#something) are left alone.
 */
export function ScrollToTop() {
  const path = usePathname();
  useEffect(() => {
    if (window.location.hash) return;
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = prev;
  }, [path]);
  return null;
}
