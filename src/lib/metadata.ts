import type { Metadata } from "next";
import type { CategoryKey, PageContent } from "@/content/types";
import { routeFor, SITE_URL } from "./site";

export function buildMetadata(category: CategoryKey, page: PageContent): Metadata {
  const path = routeFor(category, page.slug);
  return {
    title: page.seoTitle,
    description: page.description,
    alternates: { canonical: path },
    openGraph: { title: page.seoTitle, description: page.description, url: `${SITE_URL}${path}`, type: "website" },
    twitter: { card: "summary", title: page.seoTitle, description: page.description },
  };
}
