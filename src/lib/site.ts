import { ALL_PAGES } from "@/content";
import { CATEGORY_BY_SLUG, CATEGORY_MAP } from "@/content/categories";
import type { CategoryKey, PageContent } from "@/content/types";
import { routeFor } from "./routes";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://zorfly.com").replace(/\/$/, "");
export const APP_LOGIN_URL = "https://app.zorfly.com/log-in";
export const SITE_NAME = "Zorfly";

export { routeFor };

/** Looks a page up by the category URL segment (the slug of the category name) and the page slug. */
export function getPage(categorySlug: string, slug: string) {
  const cat = CATEGORY_BY_SLUG[categorySlug];
  if (!cat) return undefined;
  return ALL_PAGES.find((p) => p.category === cat.key && p.page.slug === slug);
}

export function pagesIn(category: CategoryKey): PageContent[] {
  return ALL_PAGES.filter((p) => p.category === category).map((p) => p.page);
}

/** Finds the page behind an in-site route such as "/pricing-and-plans/free-plan". */
export function pageByRoute(route: string) {
  const clean = route.split("#")[0].split("?")[0].replace(/\/$/, "") || "/";
  return ALL_PAGES.find((e) => routeFor(e.category, e.page.slug) === clean);
}

export function categoryName(key: CategoryKey) {
  return CATEGORY_MAP[key].name;
}
