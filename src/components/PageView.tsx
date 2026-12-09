import Link from "next/link";
import { Check, ChevronRight, Info } from "lucide-react";
import type { Block, CategoryKey, PageContent, PageLayout } from "@/content/types";
import { CATEGORIES } from "@/content/categories";
import { APP_LOGIN_URL, pagesIn, routeFor, SITE_URL } from "@/lib/site";
import { navLinkTo } from "@/lib/nav";
import { slugify } from "@/lib/text";
import { Faq } from "./Faq";
import { HeroMockup } from "./HeroMockup";

/* ---------- Hero ---------- */

/** Breadcrumb text is always the page name: the category crumb is the hub's name, the last crumb is this page's name. */
function Breadcrumbs({ category, page, dark }: { category: CategoryKey; page: PageContent; dark: boolean }) {
  const cat = CATEGORIES.find((c) => c.key === category)!;
  const link = dark ? "text-white/70 hover:text-white" : "text-fg/70 hover:text-link-hover";
  return (
    <nav aria-label="Breadcrumb" className="mb-5 text-sm sm:mb-6">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li><Link href="/" className={link}>Home</Link></li>
        <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 opacity-50" /></li>
        {page.slug === "overview" ? (
          <li aria-current="page" className={dark ? "text-white" : "text-fg"}>{cat.name}</li>
        ) : (
          <>
            <li><Link href={`/${cat.slug}`} className={link}>{cat.name}</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 opacity-50" /></li>
            <li aria-current="page" className={dark ? "text-white" : "text-fg"}>{page.title}</li>
          </>
        )}
      </ol>
    </nav>
  );
}

const DARK_HERO: Record<PageLayout, string> = {
  feature: "relative overflow-hidden bg-linear-to-br from-brand-700 via-brand-900 to-brand-950 text-white",
  usecase: "relative overflow-hidden bg-ink text-white",
  workflow: "",
  guide: "",
  reference: "",
};

function Hero({ category, page }: { category: CategoryKey; page: PageContent }) {
  const layout = page.layout;
  const dark = layout === "feature" || layout === "usecase";
  const demo = navLinkTo("company", "Request A Demo");
  const cta = page.cta ?? demo;

  const primary = `rounded-lg px-5 py-3 text-sm font-semibold shadow-sm ${dark ? "bg-white text-brand-900 hover:bg-brand-50" : "bg-brand-700 text-white hover:bg-brand-800"}`;
  const secondary = `rounded-lg border px-5 py-3 text-sm font-semibold ${dark ? "border-white/30 text-white hover:bg-white/10" : "border-black/15 text-fg hover:bg-black/5"}`;

  const section = dark
    ? DARK_HERO[layout]
    : layout === "workflow"
      ? "relative overflow-hidden border-b border-black/5 bg-tint"
      : "relative overflow-hidden border-b border-black/5 bg-surface";

  return (
    <section className={section}>
      <div className={`absolute inset-0 ${dark ? "bg-grid" : "bg-grid-light"}`} aria-hidden="true" />
      <div className="container-x relative grid items-center gap-8 py-8 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-16">
        <div className="rise min-w-0">
          <Breadcrumbs category={category} page={page} dark={dark} />
          <p
            className={
              layout === "workflow"
                ? "inline-flex items-center rounded-full bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-wider text-link ring-1 ring-tintline"
                : `text-sm font-semibold uppercase tracking-wider ${dark ? "text-brand-300" : "text-link"}`
            }
          >
            {page.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{page.h1}</h1>
          <p className={`mt-4 max-w-2xl text-base leading-relaxed sm:mt-5 sm:text-lg ${dark ? "text-white/80" : "text-fg/70"}`}>{page.lead}</p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            {cta.href.startsWith("http") ? (
              <a href={cta.href} className={primary}>{cta.label}</a>
            ) : (
              <Link href={cta.href} className={primary}>{cta.label}</Link>
            )}
            <a href={APP_LOGIN_URL} className={secondary}>Sign In To Zorfly</a>
          </div>
        </div>
        <div className="rise min-w-0 lg:justify-self-end">
          <HeroMockup category={category} page={page} />
        </div>
      </div>
    </section>
  );
}

/* ---------- Blocks ---------- */

function BlockView({ block, index, layout }: { block: Block; index: number; layout: PageLayout }) {
  const id = slugify(block.heading);
  const h2 = "text-2xl font-bold tracking-tight sm:text-3xl";
  switch (block.type) {
    case "text":
      return (
        <section id={id} className="scroll-mt-24">
          <h2 className={h2}>{block.heading}</h2>
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-fg/80">
            {block.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </section>
      );
    case "cards":
      return (
        <section id={id} className="scroll-mt-24">
          <h2 className={h2}>{block.heading}</h2>
          {block.intro && <p className="mt-3 max-w-3xl text-fg/70">{block.intro}</p>}
          <ul className={`mt-6 grid gap-4 ${layout === "usecase" || index % 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
            {block.items.map((it) => (
              <li key={it.title} className="rounded-2xl border border-black/10 bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md">
                <h3 className="font-semibold text-head">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg/70">{it.body}</p>
              </li>
            ))}
          </ul>
        </section>
      );
    case "steps":
      return (
        <section id={id} className="scroll-mt-24">
          <h2 className={h2}>{block.heading}</h2>
          {block.intro && <p className="mt-3 max-w-3xl text-fg/70">{block.intro}</p>}
          <ol className="mt-6 space-y-0">
            {block.steps.map((s, i) => (
              <li key={s.title} className="relative flex gap-4 pb-6 last:pb-0">
                {i < block.steps.length - 1 && <span aria-hidden="true" className="absolute left-[17px] top-9 h-[calc(100%-2.25rem)] w-px bg-tintline" />}
                <span className="z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">{i + 1}</span>
                <div>
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-fg/70">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      );
    case "checklist":
      return (
        <section id={id} className="scroll-mt-24 rounded-2xl bg-tint p-5 ring-1 ring-tint2 sm:p-6">
          <h2 className="text-xl font-bold tracking-tight">{block.heading}</h2>
          {block.intro && <p className="mt-2 text-sm text-fg/70">{block.intro}</p>}
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {block.items.map((it) => (
              <li key={it} className="flex gap-2.5 text-sm text-fg/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-link" aria-hidden="true" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </section>
      );
    case "callout":
      return (
        <aside id={id} className="scroll-mt-24 flex gap-3 rounded-2xl border border-tintline bg-surface p-5 shadow-sm">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-link" aria-hidden="true" />
          <div>
            <h2 className="font-semibold">{block.heading}</h2>
            <p className="mt-1 text-sm leading-relaxed text-fg/75">{block.body}</p>
          </div>
        </aside>
      );
    case "table":
      return (
        <section id={id} className="scroll-mt-24">
          <h2 className={h2}>{block.heading}</h2>
          {block.intro && <p className="mt-3 max-w-3xl text-fg/70">{block.intro}</p>}
          <div className="mt-6 overflow-x-auto rounded-2xl border border-black/10">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <thead className="bg-tint text-head">
                <tr>{block.columns.map((c) => <th key={c} scope="col" className="px-4 py-3 font-semibold">{c}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {block.rows.map((r, i) => (
                  <tr key={i}>{r.map((c, j) => <td key={j} className="px-4 py-3 align-top text-fg/80">{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      );
  }
}

/* ---------- Related ---------- */

function Related({ category, page, all }: { category: CategoryKey; page: PageContent; all: PageContent[] }) {
  const same = (page.related ?? [])
    .map((s) => all.find((p) => p.slug === s))
    .filter((p): p is PageContent => Boolean(p));
  const idx = CATEGORIES.findIndex((c) => c.key === category);
  const next = [1, 2, 3]
    .map((o) => CATEGORIES[(idx + o) % CATEGORIES.length])
    .filter((c) => c.key !== "legal" && c.key !== category);
  return (
    <section aria-labelledby="related-h" className="mt-12 border-t border-black/10 pt-8 sm:mt-16 sm:pt-10">
      <h2 id="related-h" className="text-xl font-bold">Keep Exploring</h2>
      {same.length > 0 && (
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {same.map((p) => (
            <li key={p.slug}>
              <Link href={routeFor(category, p.slug)} className="block h-full rounded-2xl border border-black/10 p-4 transition hover:border-brand-300 hover:shadow-sm">
                <span className="font-semibold text-head">{p.title}</span>
                <span className="mt-1 block text-sm text-fg/65 line-clamp-2">{p.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <ul className="mt-5 flex flex-wrap gap-2">
        {next.map((c) => (
          <li key={c.key}>
            <Link href={`/${c.slug}`} className="inline-block rounded-full bg-tint px-4 py-2 text-sm font-medium text-head ring-1 ring-tint2 hover:bg-tint2">
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Page ---------- */

export function PageView({ category, page, afterHero }: { category: CategoryKey; page: PageContent; afterHero?: React.ReactNode }) {
  const all = pagesIn(category);
  const isHub = page.slug === "overview";
  const cat = CATEGORIES.find((c) => c.key === category)!;
  const url = `${SITE_URL}${routeFor(category, page.slug)}`;
  const withToc = page.layout === "guide" || page.layout === "reference";
  const demo = navLinkTo("company", "Request A Demo");
  const tocItems = [
    ...page.blocks.filter((b) => b.type !== "callout").map((b) => ({ id: slugify(b.heading), label: b.heading })),
    ...(page.faqs?.length ? [{ id: "faqs", label: "FAQs" }] : []),
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: cat.name, item: `${SITE_URL}/${cat.slug}` },
        ...(isHub ? [] : [{ "@type": "ListItem", position: 3, name: page.title, item: url }]),
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.seoTitle,
      description: page.description,
      url,
    },
    ...(page.faqs?.length
      ? [{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }]
      : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero category={category} page={page} />
      {afterHero}
      <div className="container-x py-8 sm:py-12">
        <div className={withToc ? "grid gap-10 lg:grid-cols-[220px_1fr]" : ""}>
          {withToc && (
            <nav aria-label="On This Page" className="hidden lg:block">
              <div className="sticky top-24">
                <p className="text-xs font-semibold uppercase tracking-wider text-link">On This Page</p>
                <ul className="mt-3 space-y-2 border-l border-tint2 pl-4 text-sm">
                  {tocItems.map((t) => (
                    <li key={t.id}><a href={`#${t.id}`} className="text-fg/70 hover:text-link-hover">{t.label}</a></li>
                  ))}
                </ul>
              </div>
            </nav>
          )}
          <article className="min-w-0 space-y-10 sm:space-y-12">
            {page.blocks.map((b, i) => <BlockView key={i} block={b} index={i} layout={page.layout} />)}
            {isHub && (
              <section aria-labelledby="in-cat">
                <h2 id="in-cat" className="text-2xl font-bold tracking-tight sm:text-3xl">All {cat.name} Pages</h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {all.filter((p) => p.slug !== "overview").map((p) => (
                    <li key={p.slug}>
                      <Link href={routeFor(category, p.slug)} className="block h-full rounded-2xl border border-black/10 bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md">
                        <span className="font-semibold text-head">{p.title}</span>
                        <span className="mt-1.5 block text-sm leading-relaxed text-fg/65 line-clamp-3">{p.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.faqs && page.faqs.length > 0 && <Faq faqs={page.faqs} />}
            <section className="rounded-3xl bg-linear-to-br from-brand-700 to-brand-950 p-6 text-white sm:p-10">
              <h2 className="text-2xl font-bold">See How Zorfly Fits Your Team</h2>
              <p className="mt-2 max-w-xl text-white/75">Talk to us about assessing, training or recruiting with mistake finding tests, or sign in if your company already has a workspace.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={demo.href} className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-brand-900 hover:bg-brand-50">{demo.label}</Link>
                <a href={APP_LOGIN_URL} className="rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold hover:bg-white/10">Sign In</a>
              </div>
            </section>
          </article>
        </div>
        <Related category={category} page={page} all={all} />
      </div>
    </>
  );
}
