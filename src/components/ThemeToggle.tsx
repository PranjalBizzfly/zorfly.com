"use client";

import { Moon, Sun } from "lucide-react";

/** Flips the `dark` class on <html> and remembers the choice. The initial class is set by an inline script in the layout (no flash). */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const nowDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nowDark);
    try {
      localStorage.setItem("zorfly-theme", nowDark ? "dark" : "light");
    } catch {
      /* storage unavailable: the choice just won't persist */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle light and dark theme"
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-fg/80 transition hover:bg-tint hover:text-link-hover"
    >
      <Moon className="only-light h-[18px] w-[18px]" aria-hidden="true" />
      <Sun className="only-dark h-[18px] w-[18px]" aria-hidden="true" />
    </button>
  );
}
