import type { Metadata } from "next";
import { ALL_PAGES } from "@/content";
import { CATEGORIES } from "@/content/categories";
import { routeFor } from "@/lib/routes";
import { buildFooter } from "@/lib/footer-links";
import { ExploreAll, type DirectorySection } from "@/components/ExploreAll";

export const metadata: Metadata = {
  title: "Explore All Pages: Every Zorfly Page In One Place",
  description:
    "Browse every page on the Zorfly website by section, or search by name, from assessments and learning to recruitment, trust and support.",
  alternates: { canonical: "/explore-all-pages" },
};

export default function ExploreAllPages() {
  const sections: DirectorySection[] = CATEGORIES.map((c) => ({
    name: c.name,
    links: ALL_PAGES.filter((e) => e.category === c.key).map((e) => ({
      title: e.page.slug === "home" ? "Home" : e.page.title,
      href: routeFor(e.category, e.page.slug),
    })),
  })).filter((s) => s.links.length > 0);

  const subdomains: DirectorySection[] = buildFooter().subdomains.map((g) => ({
    name: g.title,
    links: g.links.map((l) => ({ title: l.label, href: l.href, external: true })),
  }));

  return <ExploreAll sections={[...sections, ...subdomains]} />;
}
