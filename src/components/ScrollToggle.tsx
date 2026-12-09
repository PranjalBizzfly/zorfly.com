"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

/** Floating button: jumps to the bottom while near the top, and back to the top otherwise. */
export function ScrollToggle() {
  const [down, setDown] = useState(true);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setDown(max <= 0 || window.scrollY < max / 2);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = () => {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: down ? document.documentElement.scrollHeight : 0, behavior: smooth ? "smooth" : "auto" });
  };

  const Icon = down ? ArrowDown : ArrowUp;
  return (
    <button
      type="button"
      onClick={go}
      aria-label={down ? "Scroll to bottom" : "Scroll to top"}
      className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-brand-700 text-white shadow-lg transition hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
