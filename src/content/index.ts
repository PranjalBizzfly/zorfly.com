import type { Block, CategoryKey, PageContent } from "./types";
import { CATEGORY_MAP } from "./categories";
import { slugify, toTitleCase } from "../lib/text";
import { routeFor } from "../lib/routes";
import { pages as company } from "./pages/company";
import { pages as assessmentPlatform } from "./pages/assessment-platform";
import { pages as mfA } from "./pages/mistake-finding-a";
import { pages as mfB } from "./pages/mistake-finding-b";
import { pages as questionBank } from "./pages/question-bank-test-builder";
import { pages as proctoring } from "./pages/proctoring";
import { pages as learning } from "./pages/learning";
import { pages as recruitment } from "./pages/recruitment";
import { pages as reporting } from "./pages/reporting";
import { pages as certs } from "./pages/certifications-scheduling";
import { pages as pricing } from "./pages/pricing";
import { pages as legal } from "./pages/legal";
import { pages as masterPanel } from "./pages/master-panel";
import { pages as accessControl } from "./pages/access-control";
import { pages as integrations } from "./pages/integrations";
import { pages as solutions } from "./pages/solutions";
import { pages as resources } from "./pages/resources";
import { pages as support } from "./pages/support";
import { pages as extCompany } from "./pages/ext-company";
import { pages as extContent } from "./pages/ext-content";
import { pages as extBusiness } from "./pages/ext-business";
import { pages as extTrust } from "./pages/ext-trust";
import { pages as extContactLegal } from "./pages/ext-contact-legal";
import { pages as extDeals1 } from "./pages/ext-deals-1";
import { pages as extDeals2 } from "./pages/ext-deals-2";

/** The homepage is hand-built in src/app/page.tsx; this entry supplies its metadata and keeps the route count honest. */
export const HOME_PAGE: PageContent = {
  slug: "home",
  title: "Home",
  h1: "Mistake finding assessment software for assessing, training and recruiting talent",
  seoTitle: "Zorfly: Mistake Finding Assessment Test Software",
  description:
    "Zorfly is a multi-tenant platform for assessing, training and recruiting talent with mistake finding tests, webcam proctoring, automated scoring and reporting.",
  eyebrow: "Home",
  lead: "Zorfly helps companies find workplace mistakes before they cost time, then close the gaps with targeted learning.",
  audience: "Training leads, HR teams, hiring teams, quality managers",
  intent: "Mistake finding assessment test software; employee and candidate assessment platform",
  source: "verified",
  layout: "feature",
  blocks: [],
};

export type Entry = { category: CategoryKey; page: PageContent };

const withCat = (category: CategoryKey, pages: PageContent[]): Entry[] =>
  pages.map((page) => ({ category, page }));

/** Flattens the per-category page maps of the extension files (master website architecture) into entries. */
const fromMaps = (...maps: Partial<Record<CategoryKey, PageContent[]>>[]): Entry[] =>
  maps.flatMap((m) =>
    (Object.entries(m) as [CategoryKey, PageContent[]][]).flatMap(([cat, list]) => withCat(cat, list)),
  );

const RAW_PAGES: Entry[] = [
  { category: "company", page: HOME_PAGE },
  ...withCat("company", company),
  ...withCat("assessment-platform", assessmentPlatform),
  ...withCat("mistake-finding", [...mfA, ...mfB]),
  ...withCat("question-bank-test-builder", questionBank),
  ...withCat("proctoring", proctoring),
  ...withCat("learning", learning),
  ...withCat("recruitment", recruitment),
  ...withCat("reporting", reporting),
  ...withCat("certifications-scheduling", certs),
  ...withCat("master-panel", masterPanel),
  ...withCat("access-control", accessControl),
  ...withCat("integrations", integrations),
  ...withCat("solutions", solutions),
  ...withCat("resources", resources),
  ...withCat("support", support),
  ...withCat("pricing", pricing),
  ...withCat("legal", legal),
  ...fromMaps(extCompany, extContent, extBusiness, extTrust, extContactLegal, extDeals1, extDeals2),
];

/* ---------- Normalisation ----------
 * One rule keeps names and URLs in step: a page name is Title Case, and its URL slug is the slug of that name.
 * The page files keep their original (legacy) slugs; they are rewritten here and remembered so that every
 * old URL can redirect to the new one. Hub pages are named after their category.
 */
const titleBlock = (b: Block): Block => {
  switch (b.type) {
    case "text":
    case "callout":
    case "checklist":
      return { ...b, heading: toTitleCase(b.heading) };
    case "cards":
      return { ...b, heading: toTitleCase(b.heading), items: b.items.map((i) => ({ ...i, title: toTitleCase(i.title) })) };
    case "steps":
      return { ...b, heading: toTitleCase(b.heading), steps: b.steps.map((s) => ({ ...s, title: toTitleCase(s.title) })) };
    case "table":
      return { ...b, heading: toTitleCase(b.heading), columns: b.columns.map(toTitleCase) };
  }
};

const legacyRoute = (category: CategoryKey, slug: string) =>
  category === "company" && slug === "home" ? "/" : slug === "overview" ? `/${category}` : `/${category}/${slug}`;

const nameOf = (category: CategoryKey, page: PageContent) =>
  page.slug === "overview" ? CATEGORY_MAP[category].name : toTitleCase(page.title);

/** Old route -> new route, for every page whose address changed. */
export const LEGACY_ROUTES: Record<string, string> = {};
const slugMap: Record<string, string> = {}; // `${category}/${oldSlug}` -> new slug

for (const { category, page } of RAW_PAGES) {
  const structural = page.slug === "overview" || page.slug === "home";
  slugMap[`${category}/${page.slug}`] = structural ? page.slug : slugify(nameOf(category, page));
}

export const ALL_PAGES: Entry[] = RAW_PAGES.map(({ category, page }) => {
  const slug = slugMap[`${category}/${page.slug}`];
  const from = legacyRoute(category, page.slug);
  const to = routeFor(category, slug);
  if (from !== to) LEGACY_ROUTES[from] = to;
  return {
    category,
    page: {
      ...page,
      slug,
      title: nameOf(category, page),
      h1: toTitleCase(page.h1),
      seoTitle: toTitleCase(page.seoTitle),
      eyebrow: toTitleCase(page.eyebrow),
      blocks: page.blocks.map(titleBlock),
      faqs: page.faqs?.map((f) => ({ ...f, q: toTitleCase(f.q) })),
      related: page.related?.map((r) => slugMap[`${category}/${r}`] ?? r),
      cta: page.cta ? { ...page.cta, label: toTitleCase(page.cta.label) } : undefined,
    },
  };
});

// A cta may point at any page, so resolve those once every legacy route is known.
for (const e of ALL_PAGES) {
  if (e.page.cta && LEGACY_ROUTES[e.page.cta.href]) e.page.cta = { ...e.page.cta, href: LEGACY_ROUTES[e.page.cta.href] };
}

const seen = new Set<string>();
for (const e of ALL_PAGES) {
  const key = `${e.category}/${e.page.slug}`;
  if (seen.has(key)) throw new Error(`Two pages share the address ${key}. Give one a different name.`);
  seen.add(key);
}
