import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { IntegrationsDirectory } from "@/components/IntegrationsDirectory";
import { CATEGORIES, DIRECTORY } from "@/data/integrations-directory";
import { SITE_URL } from "@/lib/site";

const count = DIRECTORY.length;
const title = "Zorfly Integrations: Servexa, Email, AI and Data Exports";
const description = `Browse ${count} Zorfly integrations and connectivity options, from the Servexa support integration and email configuration to AI settings, scheduled report emails and data exports.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/integrations" },
  openGraph: { title, description, url: `${SITE_URL}/integrations`, type: "website" },
  twitter: { card: "summary", title, description },
};

export default function IntegrationsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Integrations", item: `${SITE_URL}/integrations` },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "Zorfly Integrations",
        url: `${SITE_URL}/integrations`,
        description,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: count,
          itemListElement: DIRECTORY.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.name, url: `${SITE_URL}${d.href}` })),
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="border-b border-black/5 bg-surface">
        <div className="mx-auto max-w-[98rem] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><Link href="/" className="text-fg/70 hover:text-link-hover">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 opacity-50" /></li>
              <li aria-current="page">Integrations</li>
            </ol>
          </nav>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Zorfly Integrations</h1>
          <p className="mt-3 max-w-3xl text-fg/75">
            {count} integrations and connectivity options across {CATEGORIES.length} categories. Integrations are managed by platform operators in the Master Panel, and only what Zorfly actually describes is listed here. If you need a connection that is not listed, contact us rather than assume it exists.
          </p>
        </div>
      </section>
      <div className="pt-8">
        <IntegrationsDirectory />
      </div>
    </>
  );
}
