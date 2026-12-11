import Link from "next/link";
import { Activity, ArrowRight, ArrowUpRight, Award, Check, FileText, LifeBuoy, LogIn, Mail, ShieldCheck } from "lucide-react";
import { FooterAccordions, MobileActionBar } from "./FooterMobile";
import { Logo } from "./Logo";
import { PaymentIcons, SocialIcons } from "./FooterIcons";
import { buildFooter, type FooterCategoryBlock, type FooterEntry } from "@/lib/footer-links";
import { EXPLORE_ALL_HREF } from "@/lib/explore";
import { routeFor } from "@/lib/routes";

type Col = { title: string; href?: string; external?: boolean; links: FooterEntry[]; count?: number; cont?: boolean };

/** Capability cards in the brand column. Each one links to the section that covers it. */
const FEATURE_CARDS = [
  { icon: Activity, title: "Mistake Finding Tests", sub: "Find The Faults, Score Automatically", tag: "Assess", href: routeFor("mistake-finding", "overview") },
  { icon: FileText, title: "Reports And Exports", sub: "Dashboards And Scheduled Emails", tag: "Reports", href: routeFor("reporting", "overview") },
  { icon: ShieldCheck, title: "Isolated Workspaces", sub: "Every Company Kept Separate", tag: "Secure", href: routeFor("access-control", "overview") },
  { icon: LifeBuoy, title: "Help Centre", sub: "Guides And Answers", tag: "Support", href: routeFor("support", "overview") },
];

/** Verified selling points only (see docs/content-brief.md). */
const WHY_POINTS = [
  "Mistake Finding Assessments, Scored Automatically",
  "A Fully Isolated Workspace For Every Company",
  "Webcam Proctoring And Anti-Cheating Controls",
  "Capability Gaps Turned Into Targeted Learning",
];

const toCol = (b: FooterCategoryBlock): Col => ({ title: b.hub.label, href: b.hub.href, links: b.links, count: b.count });

/**
 * Stacks the groups into balanced columns (each goes under the shortest column). A group much taller than the
 * average column is split into several parts first, so one long list cannot leave the other columns empty.
 */
function packColumns(cols: Col[], n: number): Col[][] {
  const weight = (c: Col) => c.links.length + 3;
  const avg = cols.reduce((t, c) => t + weight(c), 0) / n;
  const parts: Col[] = [];
  for (const c of cols) {
    const k = Math.min(n, Math.max(1, Math.round(weight(c) / avg)));
    if (k === 1 || c.links.length < 6) { parts.push(c); continue; }
    const size = Math.ceil(c.links.length / k);
    for (let i = 0; i < k; i++) {
      const links = c.links.slice(i * size, (i + 1) * size);
      if (links.length) parts.push({ ...c, links, cont: i > 0, count: undefined });
    }
  }
  const out: Col[][] = Array.from({ length: n }, () => []);
  const h = new Array<number>(n).fill(0);
  for (const c of parts) {
    const i = h.indexOf(Math.min(...h));
    out[i].push(c);
    h[i] += c.links.length + (c.cont ? 0 : 3);
  }
  return out;
}

function Column({ c }: { c: Col }) {
  return (
    <nav className={`foot-col${c.cont ? " foot-cont" : ""}`} aria-label={c.title} data-group={c.title}>
      <details className="foot-acc" open>
      <summary className="foot-acc-sum">
        <h2>{c.href ? <Link href={c.href}>{c.title}</Link> : c.title}</h2>
      </summary>
      <ul className="m-0 list-none p-0">
        {c.links.map((l) => (
          <li key={l.href}>{c.external ? <a href={l.href}>{l.label}</a> : <Link href={l.href}>{l.label}</Link>}</li>
        ))}
        {c.href && c.count !== undefined && c.count > c.links.length && (
          <li>
            <Link href={c.href} className="foot-more">{c.count === 1 ? `View page` : `All ${c.count} Pages`}</Link>
          </li>
        )}
      </ul>
      </details>
    </nav>
  );
}

/**
 * Footer in the reference layout: brand column (social, capability cards, contact, guides), a four-column
 * product block, a "Why Zorfly" column (points, Talk To Sales, Sign In, solutions), then every other page group
 * and the subdomain sites, packed into five balanced columns, and a bar with payment marks and the copyright line.
 * buildFooter() removes repeats, so a page is linked once.
 */
export function Footer() {
  const f = buildFooter();

  const flowCols: Col[][] = [[], [], [], []];
  f.flow.map(toCol).forEach((c, i) => flowCols[i % 4].push(c));

  const featured: Col = {
    title: "Featured Pages",
    links: [
      { label: "Landing Page", href: "/zorfly" },
      { label: "Fair Price Guarantee", href: "/pricing-and-plans/fair-price-guarantee" },
      { label: "Explore All Pages", href: EXPLORE_ALL_HREF },
    ],
  };

  const mainCols: Col[] = [
    featured,
    ...f.site.map((g) => ({ title: g.title, href: g.href, links: g.links })),
    ...(f.dealsHub ? [{ title: f.dealsHub.label, href: f.dealsHub.href, links: f.deals }] : []),
  ].filter((c) => c.links.length > 0);
  const subCols: Col[] = f.subdomains
    .map((g) => ({ title: g.title, external: true, links: g.links }))
    .filter((c) => c.links.length > 0);

  return (
    <footer className="site-footer">
      <div className="foot-tab"><span>Find The Mistakes, Hire The Best</span></div>

      <div className="foot-main">
        <aside className="foot-brand" aria-label="About Zorfly">
          <Logo dark />
          <p className="foot-about">
            Mistake Finding Assessment Test Software For Assessing, Training And Recruiting Talent, In Fully Isolated
            Company Workspaces.
          </p>

          <h2 className="foot-label">Follow Us</h2>
          <SocialIcons />

          <ul className="foot-feats">
            {FEATURE_CARDS.map((c) => (
              <li key={c.title}>
                <Link href={c.href} className="fx-feat">
                  <span className="fx-feat-ico" aria-hidden="true"><c.icon /></span>
                  <span className="fx-feat-txt"><b>{c.title}</b><small>{c.sub}</small></span>
                  <span className="fx-feat-tag">{c.tag}</span>
                </Link>
              </li>
            ))}
          </ul>

          {f.badge && (
            <Link href={f.badge.href} className="fx-recog">
              <span className="fx-recog-ico" aria-hidden="true"><Award className="h-5 w-5" strokeWidth={2.2} /></span>
              <span className="fx-recog-txt"><small>Recognition</small><b>View Our Recognition</b></span>
            </Link>
          )}

          {f.contact && (
            <div className="foot-contact">
              <Link href={f.contact.href}>
                <Mail aria-hidden="true" />
                <span>{f.contact.label} Zorfly</span>
              </Link>
            </div>
          )}

          <Column c={{ ...toCol(f.insights), title: "Guides & Insights" }} />
        </aside>

        <div className="foot-flow">
          {flowCols.map((col, i) => (
            <div key={i} className="foot-flow-col">
              {col.map((c) => (
                <Column key={c.title} c={c} />
              ))}
            </div>
          ))}
        </div>

        <div className="foot-cta">
          <nav className="foot-col" aria-label="Why Zorfly">
            <h2>Why Zorfly</h2>
            <ul className="foot-points">
              {WHY_POINTS.map((p) => (
                <li key={p}>
                  <Check aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <Link href={routeFor("contact", "sales")} className="foot-pill2">
              <span className="foot-dot" aria-hidden="true" />
              <span>Talk To Sales</span>
              <ArrowRight aria-hidden="true" />
            </Link>
            <a href="https://app.zorfly.com/log-in" className="foot-enroll2">
              <span>Sign In</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </nav>
          <Column c={toCol(f.solutions)} />
        </div>
      </div>

      <div className="foot-new">
        <div className="foot-new-grid">
          {packColumns([...mainCols, ...subCols], 5).map((col, i) => (
            <div key={i} className="foot-new-col">
              {col.map((c) => (
                <Column key={`${c.title}-${c.cont ? "b" : "a"}-${c.links[0]?.href}`} c={c} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="foot-mend">
        <Logo dark />
        <p className="foot-mend-about">
          Mistake Finding Assessment Test Software For Assessing, Training And Recruiting Talent, In Fully Isolated Company Workspaces.
        </p>
        <SocialIcons />
        <div className="foot-mend-btns">
          <a href="https://app.zorfly.com/log-in"><LogIn aria-hidden="true" /> Sign In</a>
          {f.contact && <Link href={f.contact.href}><Mail aria-hidden="true" /> {f.contact.label}</Link>}
        </div>
        <Link href="/company/request-a-demo" className="foot-mend-cta">Request A Demo <ArrowRight aria-hidden="true" /></Link>
      </div>

      <div className="foot-bottom">
        <div className="inner fb-row">
          <div className="fb-links">
            {f.bottom.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
            <a href="https://app.zorfly.com/log-in">Sign In</a>
          </div>
          <PaymentIcons />
        </div>
        <div className="inner fb-legal fb-center">
          <span className="fb-copy">© {new Date().getFullYear()} Zorfly. All Rights Reserved.</span>
          <span className="fb-made">
            Made With{" "}
            <a href="https://mengo.si" target="_blank" rel="noopener noreferrer">mengo.si</a>
          </span>
        </div>
      </div>
      <FooterAccordions />
      <MobileActionBar demoHref="/company/request-a-demo" signInHref="https://app.zorfly.com/log-in" />
    </footer>
  );
}
