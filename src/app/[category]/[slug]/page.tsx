import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ALL_PAGES } from "@/content";
import { CATEGORY_MAP } from "@/content/categories";
import type { CategoryKey } from "@/content/types";
import { getPage, pagesIn, routeFor } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";
import { PageView } from "@/components/PageView";
import { ContactForm } from "@/components/ContactForm";
import { CATEGORIES } from "@/content/categories";
import Link from "next/link";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_PAGES.filter((e) => e.page.slug !== "overview" && e.page.slug !== "home").map((e) => ({
    category: CATEGORY_MAP[e.category].slug,
    slug: e.page.slug,
  }));
}

type P = { params: Promise<{ category: string; slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { category, slug } = await params;
  const entry = getPage(category, slug);
  if (!entry) return {};
  return buildMetadata(entry.category, entry.page);
}

export default async function ContentPage({ params }: P) {
  const { category, slug } = await params;
  const entry = getPage(category, slug);
  if (!entry || slug === "home" || slug === "overview") notFound();
  const key: CategoryKey = entry.category;
  const isForm = key === "company" && (entry.page.title === "Contact" || entry.page.title === "Request A Demo");
  const isSitemap = key === "company" && entry.page.title === "Site Map";

  return (
    <>
      <PageView category={key} page={entry.page} />
      {isForm && (
        <div className="mx-auto -mt-4 max-w-3xl px-4 pb-4 sm:px-6">
          <ContactForm kind={entry.page.title === "Request A Demo" ? "demo" : "contact"} />
        </div>
      )}
      {isSitemap && (
        <div className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Featured Pages</h2>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li><Link href="/zorfly" className="text-link hover:text-link-hover">Zorfly Platform Tour</Link></li>
            <li><Link href="/about-zorfly/awards" className="text-link hover:text-link-hover">Recognition</Link></li>
            <li><Link href="/pricing-and-plans/fair-price-guarantee" className="text-link hover:text-link-hover">Fair Price Guarantee</Link></li>
          </ul>
          <h2 className="mt-10 text-2xl font-bold">Every Section Of The Site</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c) => (
              <div key={c.key}>
                <Link href={`/${c.slug}`} className="font-semibold text-head hover:underline">{c.name}</Link>
                <ul className="mt-2 space-y-1 text-sm">
                  {pagesIn(c.key).filter((p) => p.slug !== "overview" && p.slug !== "home").map((p) => (
                    <li key={p.slug}><Link href={routeFor(c.key, p.slug)} className="text-fg/70 hover:text-link-hover">{p.title}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
