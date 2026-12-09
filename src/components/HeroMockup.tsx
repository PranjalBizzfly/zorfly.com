import type { CategoryKey, PageContent } from "@/content/types";
import { hash, makeCtx, type Ctx } from "./mockups/ui";
import * as A from "./mockups/designs-a";
import * as B from "./mockups/designs-b";

const DESIGNS = {
  builder: A.builder, scorecard: A.scorecard, docGrammar: A.docGrammar, docSpelling: A.docSpelling, docFormat: A.docFormat,
  image: A.image, video: A.video, spotdiff: A.spotdiff, proctor: A.proctor, anticheat: A.anticheat, qbank: A.qbank,
  learningpath: A.learningpath, quiz: A.quiz, kanban: A.kanban, leaderboard: A.leaderboard, portal: A.portal,
  analytics: A.analytics, reportemail: A.reportemail, certificate: A.certificate, calendar: A.calendar, orgchart: A.orgchart,
  flow: A.flow, quote: A.quote, rating: A.rating,
  tenants: B.tenants, invoice: B.invoice, auditlog: B.auditlog, matrix: B.matrix, isolation: B.isolation,
  integrations: B.integrations, chat: B.chat, plans: B.plans, faqsearch: B.faqsearch, contact: B.contact, legaldoc: B.legaldoc,
  articlecover: B.articlecover, ticket: B.ticket, network: B.network, press: B.press, shield: B.shield, coupon: B.coupon,
  team: B.team, sitemap: B.sitemap, esg: B.esg, map: B.map, jobcard: B.jobcard,
} satisfies Record<string, (c: Ctx) => React.ReactElement>;

type Kind = keyof typeof DESIGNS;
export const MOCKUP_KINDS = Object.keys(DESIGNS) as Kind[];

/** Keyword rules per category (first match wins), then a hash pick from the defaults. */
const RULES: Partial<Record<CategoryKey, { kw: [RegExp, Kind][]; def: Kind[] }>> = {
  company: { kw: [[/contact/, "contact"], [/demo/, "calendar"], [/site-?map/, "sitemap"], [/how|work/, "flow"], [/about|team/, "team"]], def: ["flow", "team", "scorecard", "orgchart"] },
  "assessment-platform": { kw: [[/proctor/, "proctor"], [/schedul/, "calendar"], [/assign|org/, "orgchart"], [/retake|practice/, "quiz"], [/score|result|review|grad/, "scorecard"], [/builder|creat/, "builder"]], def: ["builder", "scorecard", "orgchart", "qbank", "flow", "analytics"] },
  "mistake-finding": { kw: [[/grammar/, "docGrammar"], [/spell/, "docSpelling"], [/format/, "docFormat"], [/image|photo|visual/, "image"], [/video/, "video"], [/detail|attention|proof/, "spotdiff"], [/multiple|choice/, "quiz"]], def: ["docGrammar", "docSpelling", "docFormat", "image", "video", "spotdiff", "quiz", "scorecard"] },
  "question-bank-test-builder": { kw: [[/builder|compos|test/, "builder"], [/bank|librar/, "qbank"], [/choice/, "quiz"]], def: ["qbank", "builder", "quiz", "flow", "image"] },
  proctoring: { kw: [[/cheat|integrity|block/, "anticheat"], [/webcam|camera|live/, "proctor"]], def: ["proctor", "anticheat", "shield", "auditlog"] },
  learning: { kw: [[/path/, "learningpath"], [/practice|quiz|test/, "quiz"], [/progress/, "analytics"], [/material|librar/, "qbank"]], def: ["learningpath", "quiz", "scorecard", "qbank", "articlecover"] },
  recruitment: { kw: [[/rank|result/, "leaderboard"], [/portal/, "portal"], [/invite|link|apply/, "portal"], [/drive/, "kanban"]], def: ["kanban", "leaderboard", "portal", "jobcard", "analytics"] },
  reporting: { kw: [[/email|schedul/, "reportemail"], [/export/, "qbank"], [/dashboard|analytic/, "analytics"]], def: ["analytics", "reportemail", "scorecard", "leaderboard"] },
  "certifications-scheduling": { kw: [[/certif/, "certificate"], [/schedul|remind/, "calendar"]], def: ["certificate", "calendar", "reportemail"] },
  "master-panel": { kw: [[/bill|invoice/, "invoice"], [/plan/, "plans"], [/audit|log/, "auditlog"], [/compan|tenant/, "tenants"], [/servexa|support/, "chat"], [/integrat/, "integrations"]], def: ["tenants", "auditlog", "invoice", "plans", "chat", "analytics"] },
  "access-control": { kw: [[/isolat|database|tenant/, "isolation"], [/role|permission/, "matrix"], [/org/, "orgchart"]], def: ["matrix", "isolation", "orgchart", "auditlog", "shield"] },
  integrations: { kw: [[/servexa|support|ticket/, "chat"]], def: ["integrations", "chat", "auditlog"] },
  solutions: { kw: [[/hiring|recruit/, "kanban"], [/train|learn/, "learningpath"], [/quality|accura/, "spotdiff"], [/report/, "analytics"]], def: ["flow", "kanban", "analytics", "scorecard", "learningpath", "docGrammar"] },
  resources: { kw: [[/checklist/, "shield"], [/question|writing/, "builder"], [/design/, "flow"]], def: ["articlecover", "flow", "quiz", "qbank", "scorecard"] },
  support: { kw: [[/faq/, "faqsearch"], [/contact/, "contact"], [/servexa|ticket/, "chat"]], def: ["faqsearch", "chat", "contact", "flow"] },
  pricing: { kw: [[/plan|choos/, "plans"], [/bill/, "invoice"], [/faq/, "faqsearch"]], def: ["plans", "invoice", "faqsearch", "tenants"] },
  legal: { kw: [], def: ["legaldoc"] },
  about: { kw: [[/team|leader/, "team"], [/location/, "map"], [/award/, "certificate"], [/value|mission/, "shield"]], def: ["team", "articlecover", "flow"] },
  products: { kw: [], def: ["builder", "scorecard"] },
  services: { kw: [], def: ["calendar", "chat", "flow"] },
  industries: { kw: [], def: ["orgchart", "analytics", "docGrammar"] },
  customers: { kw: [], def: ["network", "team", "quote"] },
  "case-studies": { kw: [], def: ["analytics", "quote"] },
  testimonials: { kw: [], def: ["quote"] },
  "success-stories": { kw: [], def: ["quote", "scorecard"] },
  blog: { kw: [], def: ["articlecover"] },
  insights: { kw: [], def: ["analytics", "articlecover"] },
  guides: { kw: [], def: ["flow", "articlecover"] },
  reports: { kw: [], def: ["analytics", "reportemail"] },
  whitepapers: { kw: [], def: ["legaldoc", "articlecover"] },
  webinars: { kw: [], def: ["ticket"] },
  events: { kw: [], def: ["ticket", "calendar"] },
  partners: { kw: [[/find/, "map"]], def: ["network", "contact"] },
  vendors: { kw: [[/polic/, "legaldoc"], [/requirement/, "shield"]], def: ["network", "legaldoc", "shield"] },
  affiliates: { kw: [[/term/, "legaldoc"]], def: ["network", "coupon"] },
  careers: { kw: [], def: ["jobcard"] },
  news: { kw: [], def: ["press"] },
  media: { kw: [], def: ["press", "contact"] },
  investors: { kw: [], def: ["analytics", "legaldoc"] },
  sustainability: { kw: [], def: ["esg"] },
  esg: { kw: [], def: ["esg"] },
  csr: { kw: [], def: ["esg", "team"] },
  governance: { kw: [], def: ["shield", "legaldoc"] },
  trust: { kw: [[/privacy/, "isolation"], [/disclos/, "chat"], [/certif|compliance/, "certificate"]], def: ["shield", "isolation", "auditlog"] },
  feedback: { kw: [[/complain/, "chat"]], def: ["rating", "chat"] },
  "speak-up": { kw: [[/anonym/, "isolation"]], def: ["shield", "chat"] },
  contact: { kw: [[/sales|demo/, "calendar"], [/locat/, "map"], [/media|press/, "press"], [/partner/, "network"]], def: ["contact", "map", "chat"] },
  deals: { kw: [], def: ["coupon"] },
};

/** The design (kind) used for a page. Deterministic. */
export function mockupKindFor(category: CategoryKey, page: PageContent): string {
  const rule = RULES[category];
  if (!rule) return "flow";
  const text = `${page.slug} ${page.title}`.toLowerCase();
  for (const [re, kind] of rule.kw) if (re.test(text)) return kind;
  return rule.def[hash(`${category}/${page.slug}`) % rule.def.length];
}

export function HeroMockup({ category, page }: { category: CategoryKey; page: PageContent }) {
  const kind = mockupKindFor(category, page) as Kind;
  return DESIGNS[kind](makeCtx(category, page));
}
