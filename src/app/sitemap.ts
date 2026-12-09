import type { MetadataRoute } from "next";
import { ALL_PAGES } from "@/content";
import { routeFor, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ALL_PAGES.map((e) => ({
    url: `${SITE_URL}${routeFor(e.category, e.page.slug)}`,
    priority: e.page.slug === "home" ? 1 : e.page.slug === "overview" ? 0.8 : 0.6,
  }));
  return [...pages, { url: `${SITE_URL}/ama`, priority: 0.7 }, { url: `${SITE_URL}/zorfly`, priority: 0.7 }, { url: `${SITE_URL}/explore-all-pages`, priority: 0.7 }, { url: `${SITE_URL}/pricing-and-plans/fair-price-guarantee`, priority: 0.7 }];
}
