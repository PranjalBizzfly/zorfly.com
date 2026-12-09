import type { Category } from "./types";
import { slugify, toTitleCase } from "../lib/text";

const RAW_CATEGORIES: Omit<Category, "slug">[] = [
  { key: "company", name: "Company", description: "About Zorfly, how the platform works and how to get in touch.", count: 10 },
  { key: "assessment-platform", name: "Assessment Platform", description: "Create, assign, deliver, score and review assessments.", count: 30 },
  { key: "mistake-finding", name: "Mistake Finding Assessments", description: "Grammar, spelling, formatting and attention-to-detail tests, including image, document and video fault finding.", count: 35 },
  { key: "question-bank-test-builder", name: "Question Bank & Test Builder", description: "A shared question bank and a builder for composing tests.", count: 20 },
  { key: "proctoring", name: "Proctoring & Anti-Cheating", description: "Webcam proctoring and anti-cheating controls.", count: 20 },
  { key: "learning", name: "Learning & Learning Paths", description: "Material library, learning paths, graded learning tests and practice mode.", count: 25 },
  { key: "recruitment", name: "Recruitment", description: "Recruitment drives, candidate portal and ranked results.", count: 25 },
  { key: "reporting", name: "Reporting & Analytics", description: "Dashboards, analytics, scheduled report emails and exports.", count: 20 },
  { key: "certifications-scheduling", name: "Certifications & Scheduling", description: "Certificates, scheduled assessments and automated reminders.", count: 10 },
  { key: "master-panel", name: "Master Panel", description: "Platform operator tools for companies, plans, billing, email, AI and audit logs.", count: 20 },
  { key: "access-control", name: "Access Control & Data Isolation", description: "Role and permission based access with database-level isolation per company.", count: 15 },
  { key: "integrations", name: "Integrations", description: "Integration management and the Servexa support integration.", count: 10 },
  { key: "solutions", name: "Solutions & Use Cases", description: "How teams use Zorfly for training, quality control and hiring.", count: 20 },
  { key: "resources", name: "Guides & Resources", description: "Practical guides on assessment design, training and hiring.", count: 20 },
  { key: "support", name: "FAQs & Support", description: "Answers to common questions and how to get help.", count: 13 },
  { key: "pricing", name: "Pricing & Plans", description: "How plans work on Zorfly.", count: 5 },
  { key: "legal", name: "Legal & Policies", description: "Website policies and terms.", count: 9 },
  { key: "about", name: "About Zorfly", description: "Our story, mission, values, leadership, team, locations and recognition.", count: 8 },
  { key: "products", name: "Products", description: "What Zorfly offers as a mistake finding assessment product.", count: 1 },
  { key: "services", name: "Services", description: "Services that help companies adopt and get value from Zorfly.", count: 1 },
  { key: "industries", name: "Industries", description: "Industries and teams where accuracy and attention to detail matter.", count: 1 },
  { key: "customers", name: "Customers", description: "How Zorfly approaches customer references and customer relationships.", count: 1 },
  { key: "case-studies", name: "Case Studies", description: "How Zorfly case studies are prepared and what they will contain.", count: 1 },
  { key: "testimonials", name: "Testimonials", description: "How customer feedback is collected and published with permission.", count: 1 },
  { key: "success-stories", name: "Success Stories", description: "How customer success stories are documented and shared.", count: 1 },
  { key: "blog", name: "Blog", description: "Articles on assessment, training and hiring.", count: 1 },
  { key: "insights", name: "Insights", description: "Perspectives on workplace accuracy and capability.", count: 1 },
  { key: "guides", name: "Guides", description: "Practical how-to guides and checklists.", count: 1 },
  { key: "reports", name: "Reports", description: "Research and analysis publications.", count: 1 },
  { key: "whitepapers", name: "Whitepapers", description: "In-depth papers on assessment and capability topics.", count: 1 },
  { key: "webinars", name: "Webinars", description: "Online sessions about assessment, training and hiring.", count: 1 },
  { key: "events", name: "Events", description: "Workshops, conferences and other events.", count: 1 },
  { key: "partners", name: "Partners", description: "The Zorfly partner programme and how to find or become a partner.", count: 3 },
  { key: "vendors", name: "Vendors", description: "Supplier and vendor information and onboarding.", count: 4 },
  { key: "affiliates", name: "Affiliates", description: "The affiliate and referral programme.", count: 3 },
  { key: "careers", name: "Careers", description: "Working at Zorfly and how recruitment works.", count: 1 },
  { key: "news", name: "News", description: "Official company announcements.", count: 1 },
  { key: "media", name: "Media", description: "Press resources and media enquiries.", count: 1 },
  { key: "investors", name: "Investors", description: "Investor information and corporate disclosures.", count: 1 },
  { key: "sustainability", name: "Sustainability", description: "Our approach to responsible, sustainable business.", count: 1 },
  { key: "esg", name: "ESG", description: "Environmental, social and governance approach.", count: 1 },
  { key: "csr", name: "Corporate Social Responsibility", description: "Community engagement and social contribution.", count: 1 },
  { key: "governance", name: "Governance", description: "How the company is directed and held accountable.", count: 1 },
  { key: "trust", name: "Trust & Security", description: "Security, privacy, compliance and responsible disclosure.", count: 6 },
  { key: "feedback", name: "Feedback", description: "Share ideas, experiences and formal complaints.", count: 2 },
  { key: "speak-up", name: "Speak Up", description: "Confidential channels for raising serious concerns.", count: 5 },
  { key: "contact", name: "Contact", description: "Reach the right Zorfly team.", count: 5 },
  { key: "deals", name: "Deals & Campaigns", description: "Seasonal and promotional campaigns.", count: 21 },
];

/** Category name and URL come from one place: the URL is the slug of the Title Case name. */
export const CATEGORIES: Category[] = RAW_CATEGORIES.map((c) => {
  const name = toTitleCase(c.name);
  return { ...c, name, slug: slugify(name) };
});

export const CATEGORY_BY_SLUG = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c])) as Record<string, Category>;

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.key, c])) as Record<
  Category["key"],
  Category
>;
