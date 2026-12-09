"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight, BarChart3, BookOpen, Building2, ChevronDown, ClipboardCheck, KeyRound, Layers, Menu, ShieldCheck, Users, X,
} from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { SearchButton } from "./SearchDialog";
import type { MenuGroup, NavLink } from "@/lib/nav";

const LOGIN = "https://app.zorfly.com/log-in";
const ICONS = [ClipboardCheck, BookOpen, Users, BarChart3, Building2, KeyRound, ShieldCheck, Layers];

const isIn = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

export function Header({ groups, home, demo }: { groups: MenuGroup[]; home: NavLink; demo: NavLink }) {
  const path = usePathname() ?? "/";
  const [drawer, setDrawer] = useState(false);
  const [mobileOpen, setMobileOpen] = useState<number | null>(null);
  const [prevPath, setPrevPath] = useState(path);
  const [scrolled, setScrolled] = useState(false);
  const [menusHidden, setMenusHidden] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  // Exactly one menu is highlighted: the group whose section the current page belongs to (Home has its own link).
  const activeGroup = path === "/" ? -1 : groups.findIndex((g) => g.columns.some((c) => isIn(path, c.href)));
  const homeActive = path === "/";

  const close = useCallback(() => setDrawer(false), []);

  // Close the drawer whenever the page changes (state adjusted during render, as React recommends).
  if (prevPath !== path) {
    setPrevPath(path);
    setDrawer(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close]);

  // The bar tightens and gains a shadow once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the drawer is open, and hand focus to it and back.
  useEffect(() => {
    if (!drawer) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const btn = menuBtn.current;
    return () => {
      document.body.style.overflow = prev;
      btn?.focus();
    };
  }, [drawer]);

  const hide = () => setMenusHidden(true);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-white"
      >
        Skip To Content
      </a>
      <div className="nav-wrap">
        <Logo />

        <nav aria-label="Primary" className="contents">
          <ul className={`nav ${menusHidden ? "nav-hidden" : ""}`} onMouseLeave={() => setMenusHidden(false)}>
            <li>
              <Link href={home.href} aria-current={homeActive ? "page" : undefined} className={`nav-link ${homeActive ? "current" : ""}`}>
                {home.label}
              </Link>
            </li>
            {groups.map((g, i) => (
              <li key={g.label} className="mega-host">
                <Link
                  href={g.href}
                  aria-haspopup="true"
                  aria-current={activeGroup === i ? "true" : undefined}
                  className={`nav-link ${activeGroup === i ? "current" : ""}`}
                  onClick={hide}
                >
                  {g.label} <ChevronDown aria-hidden="true" />
                </Link>
                <div className="mega">
                  <div
                    className={`mega-cols ${g.columns.length > 8 ? "mega-dense" : ""}`}
                    style={{ "--cols": g.columns.length > 8 ? 5 : Math.min(g.columns.length, 4) } as React.CSSProperties}
                  >
                    {g.columns.map((c, ci) => {
                      const Icon = ICONS[ci % ICONS.length];
                      return (
                        <div key={c.href} className="mg">
                          <h3>
                            <span>
                              <Icon aria-hidden="true" />
                            </span>
                            {c.name}
                          </h3>
                          <ul className="m-0 list-none p-0">
                            {c.links.map((l) => (
                              <li key={l.href}>
                                <Link href={l.href} onClick={hide} aria-current={path === l.href ? "page" : undefined}>
                                  {l.title}
                                </Link>
                              </li>
                            ))}
                            <li>
                              <Link href={c.href} className="mg-all" onClick={hide}>
                                {c.count === 1 ? `View ${c.name}` : `All ${c.count} Pages`}
                              </Link>
                            </li>
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mega-foot">
                    <span>{g.tagline}</span>
                    <Link href={g.href} onClick={hide}>
                      {g.label} <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <SearchButton />
          <Link href="/contact" className="hdr-contact hidden 2xl:inline-block">
            Contact
          </Link>
          <ThemeToggle />
          <a href={LOGIN} className="hdr-login hidden sm:inline-flex">
            Sign In
          </a>
          <Link href={demo.href} className="hdr-cta hidden sm:inline-flex">
            {demo.label}
            <span className="hdr-cta-ic">
              <ArrowRight aria-hidden="true" />
            </span>
          </Link>
          <button
            ref={menuBtn}
            type="button"
            className="rounded-lg p-2 text-[var(--ink)] xl:hidden"
            aria-label="Open Menu"
            aria-expanded={drawer}
            aria-controls="mobile-drawer"
            onClick={() => setDrawer(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile side drawer. Rendered in a portal because the blurred header would otherwise trap a fixed child. */}
      {drawer &&
        createPortal(
          <div className="fixed inset-0 z-[60] xl:hidden" role="dialog" aria-modal="true" aria-label="Menu">
            <button
              type="button"
              aria-label="Close Menu"
              tabIndex={-1}
              onClick={close}
              className="mnav-backdrop absolute inset-0 h-full w-full cursor-default bg-black/55"
            />
            <aside
              id="mobile-drawer"
              className="mnav-panel absolute right-2 top-2 flex h-auto max-h-[calc(100dvh-1rem)] w-[85%] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl"
            >
              <div className="flex h-12 shrink-0 items-center justify-between border-b border-[var(--line)] px-4">
                <span className="text-base font-extrabold">Menu</span>
                <button ref={closeBtn} type="button" onClick={close} aria-label="Close Menu" className="rounded-lg p-2">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto overscroll-contain px-4 pb-3 pt-1">
                <ul className="divide-y divide-[var(--line)]">
                  <li>
                    <Link
                      href={home.href}
                      onClick={close}
                      aria-current={homeActive ? "page" : undefined}
                      className={`block py-2.5 text-base font-semibold ${homeActive ? "text-[var(--brand)]" : ""}`}
                    >
                      {home.label}
                    </Link>
                  </li>
                  {groups.map((g, i) => (
                    <li key={g.label}>
                      <button
                        type="button"
                        className={`flex w-full items-center justify-between py-2.5 text-left text-base font-semibold ${activeGroup === i ? "text-[var(--brand)]" : ""}`}
                        aria-expanded={mobileOpen === i}
                        aria-current={activeGroup === i ? "true" : undefined}
                        onClick={() => setMobileOpen(mobileOpen === i ? null : i)}
                      >
                        {g.label}
                        <ChevronDown className={`h-5 w-5 transition-transform ${mobileOpen === i ? "rotate-180" : ""}`} />
                      </button>
                      {mobileOpen === i && (
                        <div className="space-y-4 pb-4">
                          {g.columns.map((c) => (
                            <div key={c.href}>
                              <Link
                                href={c.href}
                                onClick={close}
                                aria-current={path === c.href ? "page" : undefined}
                                className={`text-sm font-bold ${isIn(path, c.href) ? "text-[var(--brand)]" : ""}`}
                              >
                                {c.name}
                              </Link>
                              {c.links.length > 0 && (
                                <ul className="mt-2 space-y-2 border-l border-[var(--line)] pl-3">
                                  {c.links.map((l) => (
                                    <li key={l.href}>
                                      <Link
                                        href={l.href}
                                        onClick={close}
                                        aria-current={path === l.href ? "page" : undefined}
                                        className={`text-sm ${path === l.href ? "font-semibold text-[var(--brand)]" : "text-[var(--ink-mute)]"}`}
                                      >
                                        {l.title}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                  <li>
                    <Link href="/contact" onClick={close} className="block py-2.5 text-base font-semibold">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="flex shrink-0 flex-col gap-2.5 border-t border-[var(--line)] p-3">
                <Link href={demo.href} onClick={close} className="hdr-cta justify-center">
                  {demo.label}
                  <span className="hdr-cta-ic">
                    <ArrowRight aria-hidden="true" />
                  </span>
                </Link>
                <a href={LOGIN} className="hdr-login justify-center">
                  Sign In
                </a>
              </div>
            </aside>
          </div>,
          document.body,
        )}
    </header>
  );
}
