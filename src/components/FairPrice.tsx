"use client";

/* Fair Price Guarantee (/pricing-and-plans/fair-price-guarantee): country-based pricing policy and the searchable
   discount-per-country table. All rates and countries come from src/content/fair-price.ts.
   The rules text is a DRAFT business policy and needs owner approval (and legal review) before publishing. */

import { TypedText } from "@/components/TypedText";
import { useDeferredValue, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { MotionConfig, motion, useScroll, useTransform } from "motion/react";
import { COUNTRIES, DISCOUNTS_APPROVED, GDP_SOURCE, TIERS, tierById, type CountryRow, type TierId } from "@/content/fair-price";

const EASE = [0.22, 1, 0.36, 1] as const;
const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 } };
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const Icon = ({ d }: { d: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

function Heading({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: ReactNode }) {
  return (
    <motion.div className="fp-heading" {...reveal} transition={{ duration: 0.5, ease: EASE }}>
      <span className="fp-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </motion.div>
  );
}

const GLOBE = "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20";
const SHIELD = "M9 12l2 2 4-4M12 3l7 4v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V7z";

const HOW = [
  { icon: GLOBE, title: "Based On Your Primary Country", body: "Pricing follows the country where your business is registered and primarily operates, not where an individual user happens to log in from." },
  { icon: "M3 3v18h18M7 15l4-4 3 3 5-6", title: "Linked To GDP Per Capita", body: "Each country is placed in a pricing tier using its GDP per capita from the World Bank. Lower-income economies fall into tiers with a larger reduction." },
  { icon: SHIELD, title: "Verified Before It Applies", body: "A country rate applies only after a short verification of your business details. Once approved, it is reflected in the arrangement agreed for your workspace." },
];

const RULES = [
  { icon: GLOBE, title: "Eligible Countries", body: "Every country in the table below can apply. Countries without current GDP data are reviewed individually rather than excluded." },
  { icon: "M3 21h18M5 21V7l7-4 7 4v14M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4", title: "Business Size", body: "Intended for small and mid-sized businesses, startups, non-profits and educational organisations. Large enterprises and subsidiaries of multinational groups pay standard pricing." },
  { icon: SHIELD, title: "Primary Country Verification", body: "We confirm your primary country from business registration, tax or billing records. VPNs, virtual offices or a single team member abroad do not change your tier." },
  { icon: "M2 7h20v12H2zM2 11h20M6 15h4", title: "Billing And Payment", body: "The billing address and payment method must match the verified country. Billing for each workspace is arranged with Zorfly." },
  { icon: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4", title: "Monthly And Annual Billing", body: "Where an approved rate applies, it applies to the billing arrangement agreed for your workspace, whether monthly or annual." },
  { icon: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", title: "Validity And Policy Changes", body: "Rates are reviewed periodically as economic data is updated. If your tier changes, the new rate applies from your next renewal, never mid-term." },
  { icon: "M9 9l6 6M15 9h.01M9 15h.01M20 12l-8 8-9-9V3h8z", title: "Combining Offers", body: "Country rates cannot be combined with other promotions or campaigns. Where several apply, the single largest reduction is used." },
  { icon: "M12 3v18M5 7h14M5 7l-3 7a4 4 0 0 0 6 0zM19 7l-3 7a4 4 0 0 0 6 0z", title: "Fair Use", body: "Zorfly may withdraw a rate obtained with inaccurate information. We will tell you first and give you the chance to correct the details." },
];

const STEPS = [
  { title: "Talk To Us About Your Plan", body: "Describe what you want to assess and who will be involved." },
  { title: "Find Your Primary Country", body: "Look up your country in the table below to see its tier." },
  { title: "Submit Business Details", body: "Share your registered business name, country and website." },
  { title: "Request Verification", body: "Contact the Zorfly team with your details to start a review." },
  { title: "Receive Confirmation", body: "We confirm your tier and the rate that applies to you." },
  { title: "Apply The Approved Rate", body: "The approved rate is reflected in the arrangement for your workspace." },
];

type SortKey = "name" | "code" | "gdp" | "discount";
const discountOf = (c: CountryRow) => tierById(c.tier).discount;

/** While rates are unapproved no percentage is shown anywhere. */
function discountText(c: CountryRow): string {
  if (c.tier === "review") return "Reviewed individually";
  const d = discountOf(c);
  return DISCOUNTS_APPROVED && d != null ? `${d}%` : "Rate To Be Confirmed";
}

type SortState = { key: SortKey; dir: 1 | -1 };
function Th({ k, sort, onSort, children }: { k: SortKey; sort: SortState; onSort: (k: SortKey) => void; children: ReactNode }) {
  const active = sort.key === k;
  return (
    <th scope="col" aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
      <button type="button" className="fp-sort" onClick={() => onSort(k)} data-active={active}>
        {children}
        <span aria-hidden="true">{active ? (sort.dir === 1 ? "↑" : "↓") : "↕"}</span>
      </button>
    </th>
  );
}

function DiscountTable() {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("all");
  const [tier, setTier] = useState<"all" | TierId>("all");
  const [sort, setSort] = useState<SortState>({ key: "gdp", dir: 1 });
  const query = useDeferredValue(q.trim().toLowerCase());

  const regions = useMemo(() => [...new Set(COUNTRIES.map((c) => c.region))].sort(), []);
  const rows = useMemo(() => {
    const list = COUNTRIES.filter(
      (c) =>
        (region === "all" || c.region === region) &&
        (tier === "all" || c.tier === tier) &&
        (!query || c.name.toLowerCase().includes(query) || c.code3.toLowerCase() === query || c.code.toLowerCase() === query),
    );
    const val = (c: CountryRow): string | number | null =>
      sort.key === "name" ? c.name : sort.key === "code" ? c.code3 : sort.key === "gdp" ? c.gdpPerCapita : discountOf(c);
    return [...list].sort((a, b) => {
      const x = val(a), y = val(b);
      if (x == null || y == null) return x == null && y == null ? a.name.localeCompare(b.name) : x == null ? 1 : -1;
      const r = typeof x === "string" ? x.localeCompare(y as string) : x - (y as number);
      return (r || a.name.localeCompare(b.name)) * sort.dir;
    });
  }, [query, region, tier, sort]);

  const sortBy = (key: SortKey) => setSort((s) => ({ key, dir: s.key === key ? ((-s.dir) as 1 | -1) : 1 }));
  const reset = () => { setQ(""); setRegion("all"); setTier("all"); };
  const filtered = q || region !== "all" || tier !== "all";
  const th = { sort, onSort: sortBy };

  return (
    <motion.div className="fp-table-card fp-card" {...reveal} transition={{ duration: 0.5, ease: EASE }}>
      <div className="fp-controls">
        <label className="fp-search">
          <Icon d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search country or code…" aria-label="Search countries" />
        </label>
        <label className="fp-select">
          <span>Region</span>
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="all">All regions</option>
            {regions.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>
        <label className="fp-select">
          <span>Tier</span>
          <select value={tier} onChange={(e) => setTier(e.target.value as "all" | TierId)}>
            <option value="all">All tiers</option>
            {TIERS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
        </label>
      </div>

      <div className="fp-meta" aria-live="polite">
        <span><b>{rows.length}</b> of {COUNTRIES.length} countries</span>
        {filtered && <button type="button" onClick={reset}>Clear filters</button>}
      </div>

      <div className="fp-scroll">
        <table className="fp-table">
          <caption className="sr-only">Discount per country. Select a column header to sort.</caption>
          <thead>
            <tr>
              <Th {...th} k="name">Primary Country</Th>
              <Th {...th} k="code">Country Code</Th>
              <Th {...th} k="gdp">GDP Per Capita</Th>
              <Th {...th} k="discount">% Discount</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.code}>
                <th scope="row" data-label="Primary country">{c.name}</th>
                <td data-label="Country code">{c.code3}</td>
                <td data-label="GDP per capita">{c.gdpPerCapita != null ? `${usd.format(c.gdpPerCapita)}${c.year ? ` (${c.year})` : ""}` : "Not reported"}</td>
                <td data-label="% Discount">{discountText(c)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="fp-empty">No countries match your search. <button type="button" onClick={reset}>Clear filters</button></p>}
      </div>
      <p className="fp-source">Source: {GDP_SOURCE.publisher}, indicator {GDP_SOURCE.indicator} ({GDP_SOURCE.name}), most recent value per country, downloaded {GDP_SOURCE.fetchedAt}. Countries with no figure are reviewed individually.</p>
    </motion.div>
  );
}

function Content() {
  const { scrollY } = useScroll();
  const slow = useTransform(scrollY, [0, 600], [0, 90]);
  const fast = useTransform(scrollY, [0, 600], [0, -70]);
  const toTable = () => document.getElementById("discounts")?.scrollIntoView({ behavior: "smooth", block: "start" });
  const counts = TIERS.map((t) => ({ t, n: COUNTRIES.filter((c) => c.tier === t.id).length }));
  const tierLine = (t: (typeof TIERS)[number]) =>
    t.id === "review" ? "Case by case" : DISCOUNTS_APPROVED && t.discount != null ? (t.discount === 0 ? "List price" : `${t.discount}% off`) : "Rate To Be Confirmed";

  return (
    <>
      <section className="fp-hero">
        <div className="fp-grid-bg" aria-hidden="true" />
        <motion.div className="fp-orb fp-orb-a" style={{ y: slow }} aria-hidden="true" />
        <motion.div className="fp-orb fp-orb-b" style={{ y: fast }} aria-hidden="true" />
        <div className="fp-container fp-hero-grid">
          <div>
            <nav className="fp-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span>
              <Link href="/pricing-and-plans">Pricing</Link><span aria-hidden="true">/</span>
              <span aria-current="page">Fair Price Guarantee</span>
            </nav>
            <motion.span className="fp-pill" {...reveal} transition={{ duration: 0.45, ease: EASE }}>Pricing Policy · Draft</motion.span>
            <h1 className="fp-title"><TypedText text="Fair Price" accent="Guarantee." accentClass="fp-grad" /></h1>
            <motion.p className="fp-lead" {...reveal} transition={{ delay: 0.12, duration: 0.5, ease: EASE }}>
              Good assessment software should not depend on where your business is based. Zorfly aims to adjust pricing by country, using GDP per capita, so teams in every economy pay a price that is fair for them.
            </motion.p>
            <motion.div className="fp-actions" {...reveal} transition={{ delay: 0.18, duration: 0.5, ease: EASE }}>
              <button type="button" className="fp-btn fp-btn-primary" onClick={toTable}>Find Your Country</button>
              <Link className="fp-btn fp-btn-ghost" href="/pricing-and-plans">View Plans</Link>
            </motion.div>
            <motion.div className="fp-stats" {...reveal} transition={{ delay: 0.24, duration: 0.5, ease: EASE }}>
              <div><b>{COUNTRIES.length}</b><span>Countries Covered</span></div>
              <div><b>{TIERS.length - 1}</b><span>Pricing Tiers</span></div>
              <div><b>{new Set(COUNTRIES.map((c) => c.region)).size}</b><span>Regions</span></div>
            </motion.div>
            <p className="fp-notice" role="note">
              <b>Draft policy.</b> The tiers, rules and rates on this page are awaiting approval. Until rates are approved, no percentage is shown.
            </p>
          </div>

          <motion.aside className="fp-snapshot" aria-label="Countries per pricing tier" initial={{ opacity: 0, y: 30, rotateX: 10 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.2, duration: 0.8, ease: EASE }}>
            <div className="fp-snapshot-head">
              <span className="fp-snapshot-dot" aria-hidden="true" />
              <b>Pricing Tiers</b>
              <small>by GDP per capita</small>
            </div>
            <ul>
              {counts.map(({ t, n }, i) => (
                <li key={t.id} data-tier={t.id}>
                  <div className="fp-snapshot-row">
                    <span className="fp-badge" data-tier={t.id}>{t.label}</span>
                    <span className="fp-snapshot-val">{tierLine(t)}</span>
                  </div>
                  <div className="fp-bar" aria-hidden="true">
                    <motion.i initial={{ width: 0 }} animate={{ width: `${(n / COUNTRIES.length) * 100}%` }} transition={{ delay: 0.5 + i * 0.1, duration: 0.9, ease: EASE }} />
                  </div>
                  <small>{n} countries</small>
                </li>
              ))}
            </ul>
            <p className="fp-snapshot-foot">Source: {GDP_SOURCE.publisher}, {GDP_SOURCE.fetchedAt.slice(0, 4)}</p>
          </motion.aside>
        </div>
      </section>

      <section className="fp-section">
        <div className="fp-container">
          <Heading eyebrow="HOW IT WORKS" title="How Country-Based Pricing Works." lead="Rates vary by country. Your tier is set by the economy your business operates in, and confirmed before it is applied." />
          <div className="fp-cards">
            {HOW.map((c, i) => (
              <motion.div key={c.title} className="fp-card fp-pad" {...reveal} transition={{ delay: i * 0.06, duration: 0.5, ease: EASE }}>
                <span className="fp-ico"><Icon d={c.icon} /></span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </motion.div>
            ))}
          </div>
          <div className="fp-tiers">
            {counts.map(({ t, n }, i) => (
              <motion.div key={t.id} className="fp-tier" data-tier={t.id} {...reveal} transition={{ delay: i * 0.05, duration: 0.45, ease: EASE }}>
                <span className="fp-badge" data-tier={t.id}>{t.label}</span>
                <b>{tierLine(t)}</b>
                <small>{t.minGdp == null && t.maxGdp == null ? "No current GDP data" : t.maxGdp == null ? `GDP per capita ≥ ${usd.format(t.minGdp!)}` : t.minGdp == null ? `GDP per capita < ${usd.format(t.maxGdp)}` : `${usd.format(t.minGdp)} – ${usd.format(t.maxGdp)}`}</small>
                <small>{n} countries</small>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="fp-section">
        <div className="fp-container">
          <Heading eyebrow="ELIGIBILITY" title="Eligibility And Rules." lead="Simple rules that keep pricing fair for every customer. (Draft, pending approval.)" />
          <div className="fp-rules">
            {RULES.map((r, i) => (
              <motion.div key={r.title} className="fp-rule fp-card" {...reveal} transition={{ delay: (i % 4) * 0.05, duration: 0.45, ease: EASE }}>
                <span className="fp-rule-ico" aria-hidden="true"><Icon d={r.icon} /></span>
                <div><h3>{r.title}</h3><p>{r.body}</p></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="fp-section">
        <div className="fp-container">
          <Heading eyebrow="HOW TO APPLY" title="Apply In Six Simple Steps." />
          <ol className="fp-steps">
            {STEPS.map((s, i) => (
              <motion.li key={s.title} className="fp-step fp-card" {...reveal} transition={{ delay: (i % 3) * 0.06, duration: 0.45, ease: EASE }}>
                <span className="fp-step-n">{i + 1}</span>
                <div><h3>{s.title}</h3><p>{s.body}</p></div>
              </motion.li>
            ))}
          </ol>
          <div className="fp-apply"><Link className="fp-btn fp-btn-primary" href="/company/contact">Request Verification</Link></div>
        </div>
      </section>

      <section className="fp-section" id="discounts">
        <div className="fp-container">
          <Heading eyebrow="DISCOUNT PER COUNTRY" title="Find Your Country's Price." lead={<>Search, filter and sort all {COUNTRIES.length} countries. Listed from the lowest GDP per capita to the highest.</>} />
          <DiscountTable />
        </div>
      </section>

      <section className="fp-section">
        <div className="fp-container">
          <motion.div className="fp-cta" {...reveal} transition={{ duration: 0.5, ease: EASE }}>
            <div>
              <h2>Questions About Your Country&apos;s Price?</h2>
              <p>Tell us where your business is based and we will confirm your tier.</p>
            </div>
            <div className="fp-actions">
              <Link className="fp-btn fp-btn-primary" href="/company/request-a-demo">Request A Demo</Link>
              <Link className="fp-btn fp-btn-ghost" href="/company/contact">Talk To Our Team</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export function FairPricePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="fp-page"><Content /></div>
    </MotionConfig>
  );
}
