import { ALL_PAGES } from "../src/content/index";

const wc = (s: string) => s.split(/\s+/).filter(Boolean).length;
const rows = ALL_PAGES.filter((e) => e.page.slug !== "home").map((e) => {
  const p = e.page;
  let w = wc(p.lead);
  for (const b of p.blocks) {
    if (b.type === "text") w += b.paragraphs.reduce((a, x) => a + wc(x), 0);
    else if (b.type === "cards") w += b.items.reduce((a, x) => a + wc(x.title + " " + x.body), 0);
    else if (b.type === "steps") w += b.steps.reduce((a, x) => a + wc(x.title + " " + x.body), 0);
    else if (b.type === "checklist") w += b.items.reduce((a, x) => a + wc(x), 0);
    else if (b.type === "callout") w += wc(b.body);
    else w += b.rows.reduce((a, x) => a + wc(x.join(" ")), 0);
  }
  for (const f of p.faqs ?? []) w += wc(f.q + " " + f.a);
  return { c: e.category, s: p.slug, w };
});
const old = new Set([
  "company", "assessment-platform", "mistake-finding", "question-bank-test-builder", "proctoring", "learning",
  "recruitment", "reporting", "certifications-scheduling", "master-panel", "access-control", "integrations",
  "solutions", "resources", "pricing",
]);
const avg = (a: number[]) => Math.round(a.reduce((x, y) => x + y, 0) / a.length);
const oldRows = rows.filter((r) => old.has(r.c));
const newRows = rows.filter((r) => !old.has(r.c));
console.log("existing pages avg words:", avg(oldRows.map((r) => r.w)));
console.log("new pages avg words:", avg(newRows.map((r) => r.w)), "min", Math.min(...newRows.map((r) => r.w)));
console.log("new pages under 600 words:", newRows.filter((r) => r.w < 600).length, "of", newRows.length);
