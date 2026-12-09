import { CATEGORY_MAP } from "@/content/categories";
import type { CategoryKey } from "@/content/types";

/** The one place a page address is made: /<category-name-slug>/<page-name-slug>. Hubs live at /<category-name-slug>. */
export function routeFor(category: CategoryKey, slug: string): string {
  if (category === "company" && slug === "home") return "/";
  const base = `/${CATEGORY_MAP[category].slug}`;
  return slug === "overview" ? base : `${base}/${slug}`;
}
