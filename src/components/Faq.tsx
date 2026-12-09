"use client";

import { useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * The one FAQ block used everywhere. The title and list are centred with a sensible width, only one question
 * is open at a time (opening a second closes the first), and the chevron points down when closed and up when open.
 * Buttons give keyboard support for free; the arrow keys, Home and End also move between questions.
 */
export function Faq({
  faqs,
  heading = "Frequently Asked Questions",
  id = "faqs",
}: {
  faqs: { q: string; a: string }[];
  heading?: string;
  id?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = faqs.length - 1;
    const to = e.key === "ArrowDown" ? (i === last ? 0 : i + 1) : e.key === "ArrowUp" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (to === null) return;
    e.preventDefault();
    buttons.current[to]?.focus();
  };

  return (
    <section id={id} className="mx-auto w-full max-w-3xl scroll-mt-24">
      <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">{heading}</h2>
      <div className="mt-6 divide-y divide-black/10 overflow-hidden rounded-2xl border border-black/10 bg-surface sm:mt-8">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <h3>
                <button
                  ref={(el) => {
                    buttons.current[i] = el;
                  }}
                  type="button"
                  id={`${base}-q${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${base}-a${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className="flex w-full items-center justify-between gap-4 p-4 text-left font-semibold hover:bg-tint/60 sm:p-5"
                >
                  <span>{f.q}</span>
                  <span
                    aria-hidden="true"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen ? "bg-brand-700 text-white" : "bg-tint2 text-link"}`}
                  >
                    <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                  </span>
                </button>
              </h3>
              <div
                id={`${base}-a${i}`}
                role="region"
                aria-labelledby={`${base}-q${i}`}
                hidden={!isOpen}
                className="px-4 pb-4 sm:px-5 sm:pb-5"
              >
                <p className="text-sm leading-relaxed text-fg/75">{f.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
