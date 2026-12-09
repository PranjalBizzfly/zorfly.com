import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATEGORIES, CATEGORY_BY_SLUG } from "@/content/categories";
import { getPage } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";
import Link from "next/link";
import { PageView } from "@/components/PageView";
import { ContactForm } from "@/components/ContactForm";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const entry = getPage(category, "overview");
  if (!entry) return {};
  return buildMetadata(entry.category, entry.page);
}

export default async function CategoryHub({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const entry = getPage(category, "overview");
  if (!entry) notFound();
  const key = CATEGORY_BY_SLUG[category].key;
  return (
    <>
      <PageView
        category={key}
        page={entry.page}
        afterHero={
          key === "contact" ? (
            <div id="contact-form" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-8 sm:px-6">
              <ContactForm kind="contact" />
            </div>
          ) : undefined
        }
      />
      {key === "pricing" && (
        <div className="container-x pb-8">
          <Link href="/pricing-and-plans/fair-price-guarantee" className="block rounded-2xl border border-black/10 bg-surface p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300">
            <h2 className="text-lg font-semibold">Fair Price Guarantee (Draft)</h2>
            <p className="mt-1 text-sm text-fg/70">See how country-based pricing is planned, using GDP per capita, and find your country. →</p>
          </Link>
        </div>
      )}
    </>
  );
}
