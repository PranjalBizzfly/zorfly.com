import { ALL_PAGES } from "@/content";
import { CATEGORY_MAP } from "@/content/categories";
import { routeFor } from "@/lib/site";

export const dynamic = "force-static";

/** Lightweight index for the header search: [title, route, section, description]. Loaded on first open, not with every page. */
export function GET() {
  const rows = ALL_PAGES.filter((e) => e.page.slug !== "home").map((e) => [
    e.page.title,
    routeFor(e.category, e.page.slug),
    CATEGORY_MAP[e.category].name,
    e.page.description.slice(0, 120),
  ]);
  return Response.json(rows);
}
