"use client";

import { useInView } from "motion/react";
import { useRef, useSyncExternalStore, type ReactNode } from "react";

/**
 * Section wrapper: eyebrow, heading, intro, hairline divider and alternating surface.
 * Sets data-inview once visible; CSS reveals the heading and staggers `.rc-stagger` children.
 * Content stays visible without JavaScript (the hidden state only applies once `data-armed` is set after hydration).
 */
export function RecognitionSection({ id, eyebrow, title, intro, tone = "plain", children }: { id: string; eyebrow?: string; title: string; intro?: string; tone?: "plain" | "alt"; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  // false on the server and during hydration, true afterwards: content is only hidden once the reveal can run.
  const armed = useSyncExternalStore(() => () => {}, () => true, () => false);
  return (
    <section ref={ref} id={id} className={`rc-section rc-tone-${tone}`} data-armed={armed ? "" : undefined} data-inview={inView ? "" : undefined} aria-labelledby={`${id}-h`}>
      <div className="rc-wrap">
        <header className="rc-section-head">
          {eyebrow && <p className="rc-eyebrow"><span aria-hidden="true" />{eyebrow}</p>}
          <h2 id={`${id}-h`}>{title}</h2>
          {intro && <p className="rc-intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
