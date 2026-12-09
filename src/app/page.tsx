import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight, Award, BarChart3, BookOpen, Building2, Camera, CheckCircle2, ClipboardCheck, FileSearch, FileText,
  Image as ImageIcon, KeyRound, Layers, Library, MessageCircleQuestion, Route, ShieldCheck, Users, Video,
} from "lucide-react";
import { HOME_PAGE, LEGACY_ROUTES } from "@/content";
import { Faq } from "@/components/Faq";
import { TypedText } from "@/components/TypedText";
import { ProductTour } from "@/components/ProductTour";
import { StatsBand, type StatItem } from "@/components/StatsBand";
import { HeroScene } from "@/components/HeroScene";
import "./home-3d.css";
import { navLinkTo } from "@/lib/nav";
import { CATEGORIES } from "@/content/categories";
import { pagesIn } from "@/lib/site";
import { toTitleCase } from "@/lib/text";
import { APP_LOGIN_URL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: HOME_PAGE.seoTitle,
  description: HOME_PAGE.description,
  alternates: { canonical: "/" },
  openGraph: { title: HOME_PAGE.seoTitle, description: HOME_PAGE.description, url: SITE_URL, type: "website" },
};

/** Pages are addressed by their name; these are the original addresses, resolved to the live ones. */
const R = (route: string) => LEGACY_ROUTES[route] ?? route;

const MODULES = [
  { icon: ClipboardCheck, title: "Assessment", href: R("/assessment-platform"), body: "Question bank, test builder, assignments, automated scoring, proctoring, retakes, results and reviews." },
  { icon: BookOpen, title: "Learning", href: R("/learning"), body: "Material library, learning paths, graded learning tests, practice mode and individual progress tracking." },
  { icon: Users, title: "Recruitment", href: R("/recruitment"), body: "Recruitment drives, a candidate portal, invite-only access, public application links and ranked results." },
  { icon: BarChart3, title: "Reporting", href: R("/reporting"), body: "Dashboards, analytics, scheduled report emails, data exports and certificates." },
  { icon: Building2, title: "Platform", href: R("/master-panel"), body: "A Master Panel for operators to manage companies, plans, billing, email, AI, audit logs and Servexa support." },
  { icon: KeyRound, title: "Access Control", href: R("/access-control"), body: "Role and permission based access, with complete database-level data isolation for every company." },
];

const MISTAKES = [
  { title: "Grammar", href: R("/mistake-finding/grammar-mistake-assessment") },
  { title: "Spelling", href: R("/mistake-finding/spelling-mistake-assessment") },
  { title: "Formatting", href: R("/mistake-finding/formatting-mistake-assessment") },
  { title: "Attention To Detail", href: R("/mistake-finding/attention-to-detail-assessment") },
];

const STEPS = [
  { icon: Library, title: "Build", body: "Draw questions from the shared question bank and compose a test in the test builder." },
  { icon: ClipboardCheck, title: "Assign", body: "Assign assessments to people in your org chart, or schedule them with automated reminders." },
  { icon: Camera, title: "Proctor And Score", body: "Webcam proctoring and anti-cheating controls, with automated scoring." },
  { icon: Route, title: "Close Gaps", body: "Capability gaps point people to targeted learning materials and learning paths." },
  { icon: BarChart3, title: "Report", body: "Dashboards, analytics, scheduled report emails, exports and certificates." },
];

const BENEFITS = [
  { icon: FileSearch, title: "Made For Finding Mistakes", body: "Built specifically as Mistake Finding Assessment Test software for grammar, spelling, formatting and attention to detail." },
  { icon: ShieldCheck, title: "Proctored And Protected", body: "Webcam proctoring and anti-cheating controls on assessments." },
  { icon: Route, title: "Gaps Lead To Learning", body: "Specific capability gaps help deliver targeted learning materials to the right people." },
  { icon: Users, title: "Hiring On The Same System", body: "Extend the same proctored assessments to recruitment through public application links." },
  { icon: BarChart3, title: "Results You Can Review", body: "Automated scoring, reviews, dashboards and scheduled report emails." },
  { icon: KeyRound, title: "Every Company Apart", body: "Fully isolated workspaces, with role and permission based access and database-level data isolation." },
];

const FAQ = ([
  { q: "What is Zorfly?", a: "Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent. It is designed specifically as Mistake Finding Assessment Test software." },
  { q: "What kinds of mistakes can a test evaluate?", a: "Tests can evaluate common workplace errors, including grammatical, spelling, formatting and attention-to-detail mistakes." },
  { q: "Can candidates take the same proctored tests?", a: "Yes. The same proctored assessments can be extended to recruitment through public application links, with a candidate portal and ranked results." },
  { q: "Is each company's data separate?", a: "Yes. Every company works in a fully isolated workspace with complete database-level data isolation." },
] as { q: string; a: string }[]).map((f) => ({ ...f, q: toTitleCase(f.q) }));

const STATS: StatItem[] = [
  { n: 6, icon: "layers", label: "Core Components", note: "Everything from the first question to the final report, in one workspace.", items: MODULES.map((m) => m.title), href: "#components", cta: "See All Six" },
  { n: 4, icon: "search", label: "Mistake Types", note: "Tests built around the errors that matter at work.", items: MISTAKES.map((m) => m.title), href: R("/mistake-finding"), cta: "Explore Mistake Finding" },
  { n: 3, icon: "image", label: "Fault-Finding Media", note: "Practical exercises where people spot faults.", items: ["Images", "Documents", "Video"], href: R("/mistake-finding"), cta: "See The Formats" },
  { n: 2, icon: "users", label: "Ways To Invite Candidates", note: "Bring candidates into the same proctored assessments.", items: ["Public Application Links", "Invite-Only Access"], href: R("/recruitment"), cta: "Explore Recruitment" },
];

const AUDIENCE = [
  { icon: BookOpen, title: "Training Leads", body: "Find capability gaps with mistake finding tests, then point people to targeted learning materials." },
  { icon: Users, title: "HR And Hiring Teams", body: "Extend proctored assessments to recruitment with public application links, invite-only access and ranked results." },
  { icon: ShieldCheck, title: "Quality Managers", body: "Test the grammar, spelling, formatting and attention to detail that quality depends on." },
  { icon: ClipboardCheck, title: "Assessment Owners", body: "Build tests from the shared question bank, assign them and review the results." },
  { icon: Building2, title: "Platform Operators", body: "Manage companies, plans, billing, email, AI and audit logs in the Master Panel." },
];

const BEFORE_AFTER = [
  { icon: FileText, before: "Generic quiz tools test recall.", after: "Tests built around grammar, spelling, formatting and attention to detail." },
  { icon: Layers, before: "Proofreading tests built by hand are slow to create and inconsistent to mark.", after: "Questions come from a shared bank, composed in a test builder and scored automatically." },
  { icon: Route, before: "Results rarely lead anywhere specific.", after: "Capability gaps point people to targeted learning materials and learning paths." },
];

function Pill({ children }: { children: React.ReactNode }) {
  return <span className="sec-pill">{children}</span>;
}

export default function Home() {
  const demo = navLinkTo("company", "Request A Demo");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", name: "Zorfly", url: SITE_URL },
      { "@type": "WebSite", name: "Zorfly", url: SITE_URL },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* 1. Hero */}
      <section className="hero-ref hs-hero relative overflow-hidden border-b border-[var(--line)]">
        <div className="hs-mesh" aria-hidden="true" />
        <div className="container-x relative z-10 grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.12fr]">
          <div>
            <span className="hr-pill">
              <span className="hr-pill-dot" /> Mistake Finding Assessment Software
            </span>
            <h1 className="hr-title mt-5" style={{ maxWidth: "13ch" }}>
              <TypedText text="Find Workplace Mistakes" accent="Before They Cost You." accentClass="hr-accent" />
            </h1>
            <p className="hr-lead mt-6">
              Zorfly is a multi-tenant platform for assessing, training and recruiting talent. Test grammar, spelling,
              formatting and attention to detail, then close the gaps with targeted learning.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={demo.href} className="hr-btn hr-btn-primary">
                {demo.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href={R("/company/how-it-works")} className="hr-btn hr-btn-ghost">See How It Works</Link>
              <Link href="/ama" className="hr-btn hr-btn-ghost">
                <MessageCircleQuestion className="h-4 w-4" aria-hidden="true" /> Ask Me Anything
              </Link>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5">
              {["Webcam proctoring", "Automated scoring", "Role-based access"].map((p) => (
                <li key={p} className="hr-proof">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
          </div>
          <HeroScene />
        </div>
      </section>

      {/* 2. Counters (verified facts only) */}
      <section data-fx="flip" className="stats-wash">
        <div className="container-x py-12">
          <StatsBand stats={STATS} />
        </div>
      </section>

      {/* 2b. Before / after */}
      <section className="container-x sec">
        <div className="mb-10 max-w-2xl">
          <Pill>The Problem</Pill>
          <h2 className="sec-title mt-4">Measuring Attention To Detail, <span className="sec-accent">Done Properly</span></h2>
          <p className="sec-lead mt-4">Most organisations know careless errors are costly, yet few measure the skill that prevents them.</p>
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {BEFORE_AFTER.map((r) => (
            <li key={r.before} className="ba-card">
              <span className="ic-soft"><r.icon className="h-5 w-5" aria-hidden="true" /></span>
              <p className="ba-before"><b>Without A Dedicated Tool</b>{r.before}</p>
              <p className="ba-after"><b>With Zorfly</b>{r.after}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Product tour */}
      <section data-fx="slideL" className="container-x sec">
        <div className="mb-10 max-w-2xl">
          <Pill>Inside Zorfly</Pill>
          <h2 className="sec-title mt-4">See What The Platform <span className="sec-accent">Does For You</span></h2>
          <p className="sec-lead mt-4">From the first question to the final report, in four steps.</p>
        </div>
        <ProductTour />
      </section>

      {/* 4. Components */}
      <section data-fx="zoom" id="components" className="container-x sec">
        <div className="mb-10 max-w-2xl">
          <Pill>One Platform</Pill>
          <h2 className="sec-title mt-4">Six Components, <span className="sec-accent">One Workspace</span></h2>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m) => (
            <li key={m.title}>
              <Link href={m.href} className="team-card group">
                <span className="ic-tile"><m.icon className="h-5 w-5" aria-hidden="true" /></span>
                <h3 className="mt-5 text-lg font-extrabold">{m.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-mute)]">{m.body}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[var(--brand-strong)] group-hover:gap-2">
                  Learn More <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Steps band */}
      <section data-fx="slideR" className="band sec-band">
        <div className="container-x">
          <div className="mb-10 max-w-2xl">
            <Pill>How It Works</Pill>
            <h2 className="sec-title mt-4">From Assessment To <span className="sec-accent">Improvement</span></h2>
          </div>
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((s, n) => (
              <li key={s.title} className="step-card">
                <span className="text-xs font-extrabold tracking-widest text-[var(--brand)]">STEP {n + 1}</span>
                <s.icon className="mt-4 h-6 w-6 text-[var(--brand)]" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-extrabold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-mute)]">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Mistake finding */}
      <section data-fx="swing" className="container-x sec grid items-center gap-12 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <Pill>Mistake Finding</Pill>
          <h2 className="sec-title mt-4">Built Around <span className="sec-accent">Finding Mistakes</span></h2>
          <p className="sec-lead mt-4">
            Tests evaluate the everyday errors that slip through work: grammatical, spelling, formatting and attention-to-detail mistakes.
          </p>
          <p className="mt-6">
            <Link href={R("/mistake-finding")} className="btn-outline">
              Explore Mistake Finding <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        </div>
        <div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {MISTAKES.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="uc-item">
                  <span className="ic-soft"><FileSearch className="h-5 w-5" aria-hidden="true" /></span>
                  <span className="mt-4 font-extrabold">{m.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {[
              { icon: Layers, t: "Multiple Choice", b: "A familiar format for knowledge and judgement questions." },
              { icon: ImageIcon, t: "Image And Document Faults", b: "Practical exercises where people identify faults in images or documents." },
              { icon: Video, t: "Video Faults", b: "Practical exercises where people spot faults in video." },
            ].map((f) => (
              <div key={f.t} className="mk-tile">
                <f.icon className="h-5 w-5 text-[var(--brand)]" aria-hidden="true" />
                <b className="mt-1">{f.t}</b>
                <span>{f.b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Proctoring / recruitment / certification */}
      <section data-fx="fold" className="container-x sec">
        <div className="mb-10 max-w-2xl">
          <Pill>Assess With Confidence</Pill>
          <h2 className="sec-title mt-4">Proctored, Hired, <span className="sec-accent">Certified</span></h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {[
            { i: Camera, t: "Webcam Proctoring And Anti-Cheating", b: "Assessments can be proctored by webcam and protected by anti-cheating controls, for employees and candidates alike.", h: R("/proctoring") },
            { i: Users, t: "Recruitment On The Same System", b: "Extend proctored assessments to hiring with recruitment drives, public application links, invite-only access and ranked results.", h: R("/recruitment") },
            { i: Award, t: "Certifications And Scheduling", b: "Schedule assessments, send automated reminders and issue certificates.", h: R("/certifications-scheduling") },
          ].map((c) => (
            <Link key={c.t} href={c.h} className="ben-card group">
              <span className="ic-tile shrink-0"><c.i className="h-5 w-5" aria-hidden="true" /></span>
              <span>
                <h3 className="text-lg font-extrabold">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-mute)]">{c.b}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[var(--brand-strong)]">Read More <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Reporting band */}
      <section data-fx="slideR" className="band sec-band">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Pill>Reporting</Pill>
            <h2 className="sec-title mt-4">Turn Results Into <span className="sec-accent">Decisions</span></h2>
            <p className="sec-lead mt-4">Dashboards and analytics show how assessments and learning are going, with scheduled report emails, data exports and certificates.</p>
            <ul className="mt-6 grid gap-3">
              {["Dashboards And Analytics", "Scheduled Report Emails", "Data Exports", "Certificates"].map((t) => (
                <li key={t} className="flex items-center gap-3 font-semibold">
                  <span className="tick-dot"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /></span> {t}
                </li>
              ))}
            </ul>
            <p className="mt-7">
              <Link href={R("/reporting")} className="btn-outline">Explore Reporting <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </p>
          </div>
          <div className="mk-card" style={{ width: "min(100%, 30rem)", marginInline: "auto" }}>
            <div className="mk-head"><BarChart3 className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" /> Assessment Overview <span className="mk-badge ml-auto">Illustrative</span></div>
            <div className="mk-bars grid h-28 grid-flow-col items-end gap-2" aria-hidden="true">
              {[35, 55, 45, 72, 60, 82, 68].map((h, i) => (
                <i key={i} style={{ height: `${h}%`, "--d": `${0.05 * i}s`, background: "var(--grad)", borderRadius: 6 } as React.CSSProperties} />
              ))}
            </div>
            <p className="text-center text-xs text-[var(--ink-mute)]">Illustrative example. No real data.</p>
          </div>
        </div>
      </section>

      {/* 9. Multi-tenant */}
      <section data-fx="drop" className="container-x sec">
        <div className="mb-10 max-w-2xl">
          <Pill>Multi-Tenant</Pill>
          <h2 className="sec-title mt-4">Every Company Apart, <span className="sec-accent">Every Role In Its Lane</span></h2>
          <p className="sec-lead mt-4">
            Each company operates in a fully isolated workspace, builds its own org chart and uses role and permission based access. Platform operators use the Master Panel to manage companies, plans, billing and integrations.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: ShieldCheck, t: "Database-Level Isolation", b: "Complete data isolation for every company.", h: R("/access-control/database-level-tenant-isolation") },
            { i: KeyRound, t: "Roles And Permissions", b: "Role and permission based access throughout.", h: R("/access-control") },
            { i: Building2, t: "Company Workspaces", b: "Org charts and assessments in each company's own space.", h: R("/master-panel") },
            { i: FileText, t: "Audit Logs", b: "Operators manage audit logs in the Master Panel.", h: R("/master-panel") },
          ].map((x) => (
            <li key={x.t}>
              <Link href={x.h} className="team-card">
                <span className="ic-soft"><x.i className="h-5 w-5" aria-hidden="true" /></span>
                <h3 className="mt-4 font-extrabold">{x.t}</h3>
                <p className="mt-1 text-sm text-[var(--ink-mute)]">{x.b}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 10. Benefits */}
      <section data-fx="spin" className="container-x sec">
        <div className="mb-10 max-w-2xl">
          <Pill>Why Teams Choose Zorfly</Pill>
          <h2 className="sec-title mt-4">Why Teams Choose <span className="sec-accent">Zorfly</span></h2>
        </div>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b) => (
            <li key={b.title} className="ben-card">
              <span className="ic-soft"><b.icon className="h-5 w-5" aria-hidden="true" /></span>
              <span>
                <h3 className="font-extrabold">{b.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-mute)]">{b.body}</p>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* 10b. Who it is for */}
      <section className="container-x sec">
        <div className="mb-10 max-w-2xl">
          <Pill>Who It Is For</Pill>
          <h2 className="sec-title mt-4">Made For The People <span className="sec-accent">Who Run Assessment</span></h2>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {AUDIENCE.map((a, i) => (
            <li key={a.title} className={`ba-aud ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}>
              <span className="ic-tile"><a.icon className="h-5 w-5" aria-hidden="true" /></span>
              <h3 className="mt-5 text-lg font-extrabold">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-mute)]">{a.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 10c. Explore every section */}
      <section className="container-x sec">
        <div className="mb-10 max-w-2xl">
          <Pill>Explore Zorfly</Pill>
          <h2 className="sec-title mt-4">Every Section, <span className="sec-accent">One Click Away</span></h2>
          <p className="sec-lead mt-4">Browse the full guide to the platform, section by section.</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map((c) => (
            <li key={c.key}>
              <Link href={`/${c.slug}`} className="ba-cat">
                <span className="ba-cat-n">{pagesIn(c.key).length}<small>Pages</small></span>
                <span className="min-w-0">
                  <b className="block font-extrabold">{c.name}</b>
                  <span className="mt-1 block text-[.82rem] leading-snug text-[var(--ink-mute)]">{c.description}</span>
                </span>
                <ArrowRight className="ba-cat-ar h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 11. FAQ */}
      <section data-fx="skew" className="container-x sec">
        <div className="mb-8 text-center">
          <Pill>FAQ</Pill>
          <h2 className="sec-title mt-4">Questions, <span className="sec-accent">Answered</span></h2>
        </div>
        <Faq faqs={FAQ} heading="Frequently Asked Questions" />
      </section>

      {/* 12. Closing CTA */}
      <section data-fx="pop" className="container-x sec pb-20">
        <div className="cta-panel relative overflow-hidden rounded-[2rem] p-8 text-center sm:p-14">
          <h2 className="sec-title mx-auto max-w-2xl">Ready To Start <span className="sec-accent">Finding Mistakes?</span></h2>
          <p className="sec-lead mx-auto mt-4 max-w-xl">Talk to us about your assessment, training or recruitment needs, ask a question, or sign in to your workspace.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={demo.href} className="hr-btn hr-btn-primary" style={{ background: "var(--grad)", color: "var(--on-brand)" }}>
              {demo.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={APP_LOGIN_URL} className="btn-outline">Sign In</a>
            <Link href="/ama#ask" className="btn-outline"><MessageCircleQuestion className="h-4 w-4" aria-hidden="true" /> Ask Me Anything</Link>
          </div>
        </div>
      </section>
    </>
  );
}
