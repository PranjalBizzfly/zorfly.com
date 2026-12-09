/**
 * Footer link groups from the "Master Website & Subdomain Architecture" document (sections 1, 2-5 and 7).
 * Section 6 (Reporting & Engagement subdomains) is deliberately not listed.
 *
 * In-site links are listed here by their original address only to keep the list readable. buildFooter()
 * resolves each one to the live page, uses the PAGE NAME as the link text, and drops any link that already
 * appeared earlier in the footer, so the footer never repeats a link.
 */
import { LEGACY_ROUTES } from "@/content";
import { CATEGORIES } from "@/content/categories";
import type { CategoryKey } from "@/content/types";
import { pageByRoute, pagesIn, routeFor } from "./site";

export type FooterEntry = { label: string; href: string; external?: boolean };
export type FooterSection = { title: string; links: FooterEntry[]; href?: string };
export type FooterCategoryBlock = { hub: FooterEntry; links: FooterEntry[]; count: number };

/** The product columns of the footer's main block. Resources and Solutions sit in the side columns instead. */
const FLOW_KEYS: CategoryKey[] = [
  "assessment-platform",
  "mistake-finding",
  "question-bank-test-builder",
  "proctoring",
  "learning",
  "recruitment",
  "reporting",
  "certifications-scheduling",
  "master-panel",
  "access-control",
  "integrations",
  "support",
  "pricing",
];
const LINKS_PER_COLUMN = 8;

const SITE_GROUPS: { title: string; links: string[] }[] = [
  {
    title: "About Zorfly",
    links: [
      "/about",
      "/about/our-story",
      "/about/mission-vision",
      "/about/values",
      "/about/leadership",
      "/about/team",
      "/about/locations",
      "/about/awards",
    ],
  },
  {
    title: "Offerings",
    links: [
      "/products",
      "/services",
      "/solutions",
      "/industries",
      "/customers",
      "/case-studies",
      "/testimonials",
      "/success-stories",
    ],
  },
  {
    title: "Learn",
    links: ["/resources", "/blog", "/insights", "/guides", "/reports", "/whitepapers", "/webinars", "/events"],
  },
  {
    title: "Business",
    links: [
      "/partners",
      "/partners/become-a-partner",
      "/partners/find-a-partner",
      "/vendors",
      "/vendors/become-a-vendor",
      "/vendors/requirements",
      "/vendors/policies",
      "/affiliates",
      "/affiliates/join",
      "/affiliates/terms",
    ],
  },
  {
    title: "Corporate",
    links: ["/careers", "/news", "/media", "/investors", "/sustainability", "/esg", "/csr", "/governance"],
  },
  {
    title: "Trust & Security",
    links: [
      "/trust",
      "/trust/security",
      "/trust/privacy",
      "/trust/compliance",
      "/trust/certifications",
      "/trust/responsible-disclosure",
    ],
  },
  {
    title: "Speak Up & Feedback",
    links: [
      "/speak-up",
      "/speak-up/anonymous-report",
      "/speak-up/ethics",
      "/speak-up/workplace",
      "/speak-up/whistleblower",
      "/feedback",
      "/feedback/complaints",
    ],
  },
  {
    title: "Support & Contact",
    links: [
      "/support",
      "/support/help-centre",
      "/support/faq",
      "/support/contact",
      "/contact",
      "/contact/sales",
      "/contact/media",
      "/contact/partners",
      "/contact/locations",
    ],
  },
  {
    title: "Legal",
    links: [
      "/legal",
      "/legal/terms-of-use",
      "/legal/privacy-policy",
      "/legal/cookie-policy",
      "/legal/accessibility-statement",
      "/legal/notices",
      "/legal/disclaimer",
      "/legal/licenses",
      "/legal/dpa",
    ],
  },
];

const DEAL_SLUGS = [
  "black-friday",
  "cyber-monday",
  "11-11-singles-day",
  "christmas",
  "new-year",
  "boxing-day",
  "year-end-clearance",
  "easter",
  "valentines-day",
  "summer-sale",
  "back-to-business",
  "spring-sale",
  "anniversary",
  "founders-day",
  "flash-sale",
  "lifetime-deal",
  "startup-small-business",
  "world-productivity-day",
  "halloween",
  "secret-deal",
];

/** Separate subdomain sites. They are not pages of this site, so their text is simply the site's name. */
const SUBDOMAIN_GROUPS: { title: string; sub: [string, string][] }[] = [
  {
    title: "Customer Ecosystem",
    sub: [
      ["account", "Account"],
      ["portal", "Portal"],
      ["support", "Support Desk"],
      ["community", "Community"],
      ["academy", "Academy"],
      ["billing", "Billing"],
      ["onboarding", "Onboarding"],
      ["feedback", "Feedback"],
    ],
  },
  {
    title: "Business Ecosystem",
    sub: [
      ["partners", "Partner Portal"],
      ["vendors", "Vendor Portal"],
      ["affiliates", "Affiliate Portal"],
      ["resellers", "Resellers"],
      ["marketplace", "Marketplace"],
      ["procurement", "Procurement"],
    ],
  },
  {
    title: "Technology Ecosystem",
    sub: [
      ["developers", "Developers"],
      ["docs", "Documentation"],
      ["api", "API"],
      ["status", "Status"],
      ["integrations", "Integrations"],
      ["sandbox", "Sandbox"],
      ["labs", "Labs"],
      ["changelog", "Changelog"],
    ],
  },
  {
    title: "Corporate Sites",
    sub: [
      ["careers", "Careers"],
      ["trust", "Trust"],
      ["media", "Media"],
      ["investors", "Investors"],
      ["sustainability", "Sustainability"],
    ],
  },
];

export type Footer = {
  badge: FooterEntry | null;
  contact: FooterEntry | null;
  insights: FooterCategoryBlock;
  flow: FooterCategoryBlock[];
  solutions: FooterCategoryBlock;
  site: FooterSection[];
  dealsHub: FooterEntry | null;
  deals: FooterEntry[];
  subdomains: FooterSection[];
  bottom: FooterEntry[];
};

export function buildFooter(): Footer {
  const seen = new Set<string>();
  /** Resolves an in-site address (old or new) to an entry labelled with the page name; null if missing or already used. */
  const page = (route: string): FooterEntry | null => {
    const e = pageByRoute(LEGACY_ROUTES[route] ?? route);
    if (!e) return null;
    const href = routeFor(e.category, e.page.slug);
    if (seen.has(href)) return null;
    seen.add(href);
    return { label: e.page.title, href };
  };
  const list = (routes: string[]) => routes.map(page).filter((x): x is FooterEntry => x !== null);

  // The recognition badge and the Contact button come first, so the plain lists below skip them.
  const badge = page("/about/awards");
  const contact = page("/company/contact");

  const block = (k: CategoryKey): FooterCategoryBlock => {
    const cat = CATEGORIES.find((c) => c.key === k)!;
    const hub = page(`/${k}`) ?? { label: cat.name, href: `/${cat.slug}` };
    const links = pagesIn(k)
      .filter((p) => p.slug !== "overview")
      .slice(0, LINKS_PER_COLUMN)
      .map((p) => page(routeFor(k, p.slug)))
      .filter((x): x is FooterEntry => x !== null);
    return { hub, links, count: pagesIn(k).length };
  };
  const insights = block("resources");
  const flow = FLOW_KEYS.map(block);
  const solutions = block("solutions");

  // The section name links to the group's lead page (its first page), which is taken out of the list so it is linked once.
  const site = SITE_GROUPS.map((g) => {
    const links = list(g.links);
    const lead = links.length > 1 ? links.shift() : undefined;
    return { title: g.title, href: lead?.href ?? links[0]?.href, links };
  }).filter((g) => g.links.length > 0);
  const dealsHub = page("/deals");
  const deals = list(DEAL_SLUGS.map((s) => `/deals/${s}`));

  const subdomains = SUBDOMAIN_GROUPS.map((g) => ({
    title: g.title,
    links: g.sub.map(([name, label]) => ({ label, href: `https://${name}.zorfly.com`, external: true })),
  }));

  const bottom = list(["/company/site-map"]);
  return { badge, contact, insights, flow, solutions, site, dealsHub, deals, subdomains, bottom };
}
