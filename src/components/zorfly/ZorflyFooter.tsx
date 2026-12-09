"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { APP_LOGIN_URL } from "@/lib/site";

/* Footer used only on /zorfly. Every link points at a section on this page or an existing route.
   Social icons are intentionally absent: no Zorfly social profile URLs are confirmed. */

type L = { label: string; href: string };
const COLS: { title: string; links: L[] }[] = [
  { title: "Product", links: [
    { label: "Features", href: "#showcase" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Integrations", href: "#integrations" },
    { label: "Pricing", href: "#pricing" },
  ] },
  { title: "Company", links: [
    { label: "About Zorfly", href: "/about-zorfly" },
    { label: "Contact", href: "/company/contact" },
    { label: "Recognition", href: "/about-zorfly/awards" },
  ] },
  { title: "Resources", links: [
    { label: "Blog", href: "/blog" },
    { label: "FAQs", href: "#faq" },
    { label: "Support", href: "/faqs-and-support" },
  ] },
  { title: "Legal", links: [
    { label: "Privacy Policy", href: "/legal-and-policies/privacy-policy" },
    { label: "Terms of Use", href: "/legal-and-policies/terms-of-use" },
    { label: "Cookie Policy", href: "/legal-and-policies/cookie-policy" },
    { label: "Fair Price Guarantee", href: "/pricing-and-plans/fair-price-guarantee" },
  ] },
];

const toSection = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
  const el = document.getElementById(hash.slice(1));
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", hash);
};

export function ZorflyFooter() {
  return (
    <footer className="l7f" aria-labelledby="l7f-title">
      <div className="l7f-glow" aria-hidden="true" />
      <div className="l7f-in">
        <div className="l7f-top">
          <div className="l7f-brand">
            <a href="#top" className="l7f-logo" onClick={(e) => toSection(e, "#top")} aria-label="Zorfly, back to top">
              <span className="l7f-mark">Z</span>
              <span>Zorfly</span>
            </a>
            <p id="l7f-title" className="l7f-tagline">Mistake finding assessment software.</p>
            <p className="l7f-desc">
              Assess, train and recruit talent with mistake finding tests, webcam proctoring, automated scoring and reporting, in fully isolated company workspaces.
            </p>
            <div className="l7f-actions">
              <Link className="l7-btn l7-btn-primary" href="/company/request-a-demo">Request a Demo</Link>
              <a className="l7-btn l7-btn-ghost" href={APP_LOGIN_URL}>Sign In</a>
            </div>
          </div>

          <nav className="l7f-cols" aria-label="Zorfly page footer">
            {COLS.map((c) => (
              <div key={c.title} className="l7f-col">
                <h3>{c.title}</h3>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.href.startsWith("#") ? <a href={l.href} onClick={(e) => toSection(e, l.href)}>{l.label}</a> : <Link href={l.href}>{l.label}</Link>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="l7f-bar">
          <p>© {new Date().getFullYear()} Zorfly. All rights reserved.</p>
          <div className="l7f-bar-links">
            <Link href="/">Main Website</Link>
            <Link href="/company/site-map">All Pages</Link>
            <Link href="/integrations">App Integrations</Link>
            <a href="#top" onClick={(e) => toSection(e, "#top")}>Back To Top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
