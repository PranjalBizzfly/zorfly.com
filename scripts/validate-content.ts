import { ALL_PAGES } from "../src/content/index";
import { CATEGORIES } from "../src/content/categories";
import { routeFor } from "../src/lib/routes";
import type { CategoryKey } from "../src/content/types";

const errors: string[] = [];
const warns: string[] = [];
const err = (m: string) => errors.push(m);
const warn = (m: string) => warns.push(m);

const route = (c: CategoryKey, s: string) => routeFor(c, s);

const expectedTotal = CATEGORIES.reduce((a, c) => a + c.count, 0);
if (ALL_PAGES.length !== expectedTotal) err(`Total pages ${ALL_PAGES.length} !== ${expectedTotal}`);
for (const c of CATEGORIES) {
  const n = ALL_PAGES.filter((p) => p.category === c.key).length;
  if (n !== c.count) err(`Category ${c.key}: ${n} pages, expected ${c.count}`);
  if (c.key !== "company" && !ALL_PAGES.some((p) => p.category === c.key && p.page.slug === "overview")) err(`Category ${c.key}: missing overview`);
}

const routes = new Set<string>();
const titles = new Map<string, string>();
const descs = new Map<string, string>();
const h1s = new Map<string, string>();
const words: number[] = [];
const wc = (s: string) => s.split(/\s+/).filter(Boolean).length;

for (const { category, page: p } of ALL_PAGES) {
  const r = route(category, p.slug);
  if (routes.has(r)) err(`Duplicate route ${r}`);
  routes.add(r);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) err(`${r}: bad slug`);
  for (const [map, val, label] of [[titles, p.seoTitle, "seoTitle"], [descs, p.description, "description"], [h1s, p.h1, "h1"]] as const) {
    if (map.has(val)) err(`${r}: duplicate ${label} (also ${map.get(val)})`);
    map.set(val, r);
  }
  if (p.seoTitle.length > 60) warn(`${r}: seoTitle ${p.seoTitle.length} chars`);
  if (p.description.length < 110 || p.description.length > 165) warn(`${r}: description ${p.description.length} chars`);
  if (p.slug !== "home") {
    if (p.blocks.length < 4) warn(`${r}: only ${p.blocks.length} blocks`);
    let w = wc(p.lead);
    for (const b of p.blocks) {
      if (b.type === "text") w += b.paragraphs.reduce((a, x) => a + wc(x), 0);
      else if (b.type === "cards") w += wc(b.intro ?? "") + b.items.reduce((a, x) => a + wc(x.title + " " + x.body), 0);
      else if (b.type === "steps") w += wc(b.intro ?? "") + b.steps.reduce((a, x) => a + wc(x.title + " " + x.body), 0);
      else if (b.type === "checklist") w += wc(b.intro ?? "") + b.items.reduce((a, x) => a + wc(x), 0);
      else if (b.type === "callout") w += wc(b.body);
      else w += wc(b.intro ?? "") + b.rows.reduce((a, x) => a + wc(x.join(" ")), 0);
    }
    for (const f of p.faqs ?? []) w += wc(f.q + " " + f.a);
    words.push(w);
    if (w < 450) warn(`${r}: only ~${w} words`);
  }
}

const slugsIn = (c: string) => new Set(ALL_PAGES.filter((e) => e.category === c).map((e) => e.page.slug));
for (const { category, page: p } of ALL_PAGES) {
  const ok = slugsIn(category);
  for (const s of p.related ?? []) if (!ok.has(s) || s === p.slug) err(`${route(category, p.slug)}: bad related "${s}"`);
  if (p.cta) {
    const h = p.cta.href;
    if (h.startsWith("http")) {
      if (h !== "https://app.zorfly.com/log-in") err(`${route(category, p.slug)}: external cta ${h}`);
    } else if (!routes.has(h)) err(`${route(category, p.slug)}: cta to missing route ${h}`);
  }
}

words.sort((a, b) => a - b);
console.log(`pages=${ALL_PAGES.length} routes=${routes.size}`);
console.log(`words/page min=${words[0]} median=${words[Math.floor(words.length / 2)]} max=${words[words.length - 1]}`);
console.log(`ERRORS: ${errors.length}`);
errors.forEach((e) => console.log("  E " + e));
console.log(`WARNINGS: ${warns.length}`);
warns.forEach((e) => console.log("  W " + e));
process.exit(errors.length ? 1 : 0);
