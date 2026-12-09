import { CATEGORIES } from "@/content/categories";
import type { CategoryKey } from "@/content/types";
import { pageByRoute, pagesIn, routeFor } from "./site";

export type MenuColumn = {
  name: string;
  href: string;
  description: string;
  /** Total pages in the section (for the "All N pages" link). */
  count: number;
  links: { title: string; href: string }[];
};
export type MenuGroup = { label: string; href: string; tagline: string; columns: MenuColumn[] };
export type NavLink = { label: string; href: string };

/**
 * Every category belongs to exactly one header menu, so every page highlights exactly one menu.
 * Link text is always the page name and the address is the page's own address.
 */
const GROUPS: { label: string; tagline: string; keys: CategoryKey[] }[] = [
  { label: "Assessment", tagline: "Build, deliver, proctor and score mistake finding assessments.", keys: ["assessment-platform", "mistake-finding", "question-bank-test-builder", "proctoring"] },
  { label: "Learning & Hiring", tagline: "Close capability gaps with learning, and extend proctored tests to recruitment.", keys: ["learning", "recruitment", "certifications-scheduling"] },
  { label: "Reporting", tagline: "Dashboards, analytics, scheduled report emails, exports and certificates.", keys: ["reporting"] },
  { label: "Platform", tagline: "The Master Panel, access control, data isolation and integrations.", keys: ["master-panel", "access-control", "integrations"] },
  {
    label: "Solutions",
    tagline: "How teams use Zorfly, with products, services and industries.",
    keys: ["solutions", "products", "services", "industries", "customers", "case-studies", "testimonials", "success-stories"],
  },
  {
    label: "Resources",
    tagline: "Guides, articles, support, pricing and ways to give feedback.",
    keys: [
      "resources", "blog", "insights", "guides", "reports", "whitepapers", "webinars", "events",
      "support", "pricing", "feedback", "speak-up",
    ],
  },
  {
    label: "Company",
    tagline: "About Zorfly, partners, trust and security, contact and more.",
    keys: [
      "company", "about", "careers", "news", "media", "investors", "sustainability", "esg", "csr", "governance",
      "partners", "vendors", "affiliates", "trust", "legal", "contact", "deals",
    ],
  },
];

export function buildMenu(): MenuGroup[] {
  return GROUPS.map((g) => ({
    label: g.label,
    tagline: g.tagline,
    href: `/${CATEGORIES.find((c) => c.key === g.keys[0])!.slug}`,
    columns: g.keys.map((k) => {
      const cat = CATEGORIES.find((c) => c.key === k)!;
      return {
        name: cat.name,
        href: `/${cat.slug}`,
        description: cat.description,
        count: pagesIn(k).length,
        links: pagesIn(k)
          .filter((p) => p.slug !== "overview" && p.slug !== "home")
          .slice(0, 5)
          .map((p) => ({ title: p.title, href: routeFor(k, p.slug) })),
      };
    }),
  }));
}

/** A page's name and address, for buttons that point at one specific page (for example Request A Demo). */
export function navLinkTo(category: CategoryKey, title: string): NavLink {
  const e = pagesIn(category).find((p) => p.title === title);
  if (!e) throw new Error(`No page named "${title}" in ${category}`);
  return { label: e.title, href: routeFor(category, e.slug) };
}

export const HOME_LINK: NavLink = { label: pageByRoute("/")?.page.title ?? "Home", href: "/" };
