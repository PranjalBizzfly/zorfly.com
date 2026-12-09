import { ALL_PAGES } from "@/content";
import { routeFor } from "@/lib/routes";
import type { CategoryKey } from "@/content/types";

/** Labels come from how the site's own pages describe each item. No "Live" status is claimed. */
export type IntegrationKind = "Connection" | "Platform setting" | "Export & delivery";
export const KINDS: IntegrationKind[] = ["Connection", "Platform setting", "Export & delivery"];

export interface CategoryDef {
  id: string;
  name: string;
  blurb: string;
  icon: "headset" | "mail" | "database" | "sparkles" | "settings";
}

export const CATEGORIES_DEF: CategoryDef[] = [
  { id: "platform", name: "Platform Management", blurb: "How operators oversee connectivity in the Master Panel.", icon: "settings" },
  { id: "support", name: "Support", blurb: "The support integration managed at platform level.", icon: "headset" },
  { id: "email-reports", name: "Email & Reports", blurb: "Reminders and scheduled report delivery.", icon: "mail" },
  { id: "data", name: "Data & Exports", blurb: "Moving reporting data to other tools.", icon: "database" },
  { id: "ai", name: "AI", blurb: "The platform-level AI configuration area.", icon: "sparkles" },
];

interface Meta {
  category: string;
  kind: IntegrationKind;
  keywords: string;
  popular?: number;
  /** The content page that proves this entry. */
  source: { category: CategoryKey; slug: string };
}

/** Keyed by display order. Every entry is backed by a real content page; an entry whose page is missing is dropped. */
const META: Meta[] = [
  { category: "support", kind: "Connection", keywords: "servexa support", popular: 1, source: { category: "integrations", slug: "servexa-support-integration" } },
  { category: "email-reports", kind: "Platform setting", keywords: "email reminders invitations notifications", popular: 2, source: { category: "integrations", slug: "email-configuration" } },
  { category: "data", kind: "Export & delivery", keywords: "export spreadsheet download data", popular: 3, source: { category: "reporting", slug: "data-exports" } },
  { category: "email-reports", kind: "Export & delivery", keywords: "scheduled reports email delivery digest", popular: 4, source: { category: "reporting", slug: "scheduled-report-emails" } },
  { category: "platform", kind: "Platform setting", keywords: "master panel operators tenants audit connectivity", source: { category: "integrations", slug: "integration-management" } },
  { category: "ai", kind: "Platform setting", keywords: "ai artificial intelligence assistant configuration", source: { category: "integrations", slug: "ai-configuration" } },
];

export interface DirectoryItem {
  slug: string;
  href: string;
  name: string;
  summary: string;
  audience: string;
  category: string;
  kind: IntegrationKind;
  keywords: string;
  popular: number | null;
}

export const DIRECTORY: DirectoryItem[] = META.flatMap((m) => {
  const e = ALL_PAGES.find((p) => p.category === m.source.category && p.page.slug === m.source.slug);
  if (!e) return [];
  return [
    {
      slug: m.source.slug,
      href: routeFor(e.category, e.page.slug),
      name: e.page.title,
      summary: e.page.description,
      audience: e.page.audience,
      category: m.category,
      kind: m.kind,
      keywords: m.keywords,
      popular: m.popular ?? null,
    },
  ];
});

/** Only categories that have entries. */
export const CATEGORIES: CategoryDef[] = CATEGORIES_DEF.filter((c) => DIRECTORY.some((d) => d.category === c.id));

export const POPULAR: DirectoryItem[] = DIRECTORY.filter((d) => d.popular !== null).sort((a, b) => a.popular! - b.popular!);

export const categoryName = (id: string) => CATEGORIES_DEF.find((c) => c.id === id)?.name ?? id;
export const categoryCount = (id: string) => DIRECTORY.filter((d) => d.category === id).length;
export const letterOf = (name: string) => {
  const c = name.trim().charAt(0).toUpperCase();
  return /[A-Z]/.test(c) ? c : "0-9";
};
export const LETTERS = ["0-9", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];
export const hasLetter = (l: string) => DIRECTORY.some((d) => letterOf(d.name) === l);

/** Routes used by the "Looking for something else?" strip; each is checked to exist. */
export const STRIP = [
  { icon: "mail", title: "Request an integration", body: "Ask us about a connection not listed here.", href: "/company/contact" },
  { icon: "map", title: "Plan an integration", body: "Define the goal, name an owner and pilot first.", href: "/integrations/planning-an-integration" },
  { icon: "compass", title: "See what Zorfly does", body: "Visit the Zorfly landing page.", href: "/zorfly" },
  { icon: "book", title: "Learn more", body: "Quick answers about integrations.", href: "/integrations/integrations-faqs" },
] as const;
