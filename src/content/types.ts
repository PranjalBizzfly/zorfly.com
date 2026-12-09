export type Block =
  | { type: "text"; heading: string; paragraphs: string[] }
  | { type: "cards"; heading: string; intro?: string; items: { title: string; body: string }[] }
  | { type: "steps"; heading: string; intro?: string; steps: { title: string; body: string }[] }
  | { type: "checklist"; heading: string; intro?: string; items: string[] }
  | { type: "callout"; heading: string; body: string }
  | { type: "table"; heading: string; intro?: string; columns: string[]; rows: string[][] };

export type PageLayout = "feature" | "workflow" | "guide" | "usecase" | "reference";

export type PageContent = {
  /** URL segment inside the category. "overview" = the category hub at /<category>. */
  slug: string;
  /** Short title used in menus, cards and breadcrumbs. */
  title: string;
  h1: string;
  /** <= 60 characters, unique across the site. */
  seoTitle: string;
  /** 130-160 characters, unique across the site. */
  description: string;
  eyebrow: string;
  /** One or two sentence intro under the H1. */
  lead: string;
  audience: string;
  /** The search intent the page serves. */
  intent: string;
  /** "verified" = describes Zorfly capabilities from the client description. "general-guidance" = general practice advice, no product claims beyond verified ones. */
  source: "verified" | "general-guidance";
  layout: PageLayout;
  blocks: Block[];
  faqs?: { q: string; a: string }[];
  /** Slugs of other pages in the SAME category. */
  related?: string[];
  cta?: { label: string; href: string };
};

export type CategoryKey =
  | "company"
  | "assessment-platform"
  | "mistake-finding"
  | "question-bank-test-builder"
  | "proctoring"
  | "learning"
  | "recruitment"
  | "reporting"
  | "certifications-scheduling"
  | "master-panel"
  | "access-control"
  | "integrations"
  | "solutions"
  | "resources"
  | "support"
  | "pricing"
  | "legal"
  | "about"
  | "products"
  | "services"
  | "industries"
  | "customers"
  | "case-studies"
  | "testimonials"
  | "success-stories"
  | "blog"
  | "insights"
  | "guides"
  | "reports"
  | "whitepapers"
  | "webinars"
  | "events"
  | "partners"
  | "vendors"
  | "affiliates"
  | "careers"
  | "news"
  | "media"
  | "investors"
  | "sustainability"
  | "esg"
  | "csr"
  | "governance"
  | "trust"
  | "feedback"
  | "speak-up"
  | "contact"
  | "deals";

export type Category = {
  key: CategoryKey;
  /** URL segment, always the slug of `name`. */
  slug: string;
  name: string;
  description: string;
  count: number;
};
