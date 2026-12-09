"use client";

import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { APP_LOGIN_URL } from "@/lib/site";
import { TypedText } from "@/components/TypedText";
import { Scene } from "./three/SceneHost";
import { TestMock } from "./Mockups";
import { PromoPopup } from "./PromoPopup";
import { ZorflyFooter } from "./ZorflyFooter";

/* /zorfly: a single-page tour of the platform. Every capability comes from the existing site content (home page,
   How it works, Pricing, Integrations). Nothing here is invented: screens are illustrations and are labelled as such,
   and no prices, customers, ratings or statistics are shown. */

const EASE = [0.22, 1, 0.36, 1] as const;
const DEMO_URL = "/company/request-a-demo";
const CONTACT_URL = "/company/contact";

function Reveal({ children, delay = 0, className, style }: { children: ReactNode; delay?: number; className?: string; style?: CSSProperties }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className} style={style} initial={{ opacity: 0, y: reduced ? 0 : 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0.01 : 0.7, delay: reduced ? 0 : delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

const P = {
  check: "M20 6L9 17l-5-5",
  arrow: "M5 12h14M12 5l7 7-7 7",
  build: "M4 4h16v12H4zM8 20h8M12 16v4M8 10l2.5 2.5L16 7",
  calendar: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4",
  camera: "M3 7h4l2-3h6l2 3h4v13H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  route: "M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 17h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6",
  chart: "M3 3v18h18M7 15l4-4 3 3 6-6",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  book: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5V21h16",
  award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 13.9 7 22l5-3 5 3-1.5-8.1",
  building: "M3 21h18M5 21V7l7-4 7 4v14M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4",
  key: "M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zM15.5 7.5l3 3L22 7l-3-3",
  shield: "M9 12l2 2 4-4M12 3l7 4v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V7z",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  spark: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z",
  download: "M12 3v12M7 10l5 5 5-5M5 21h14",
  support: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01",
  log: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  layers: "M12 2l10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5",
};
const Icon = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });

/* Click (or Enter) enlarges a screen; Esc or a click closes it. */
function Zoom({ alt, big, children }: { alt: string; big: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e: globalThis.KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", k);
      document.body.style.overflow = prev;
    };
  }, [open]);
  return (
    <>
      <div role="button" tabIndex={0} className="l3-zoom" aria-label={`Enlarge: ${alt}`} onClick={() => setOpen(true)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(true))}>
        {children}
        <span className="l3-zoom-hint" aria-hidden="true">Click to enlarge</span>
      </div>
      {open &&
        createPortal(
          <div className="l3-lightbox zp" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)}>
            <button type="button" className="l3-lightbox-x" aria-label="Close">×</button>
            <div className="l3-lightbox-dash" onClick={(e) => e.stopPropagation()}>{big}</div>
          </div>,
          document.body,
        )}
    </>
  );
}

type BtnProps = { children: ReactNode; kind?: "primary" | "ghost"; lg?: boolean; href?: string; onClick?: () => void; arrow?: boolean };
function Btn({ children, kind = "primary", lg = false, href, onClick, arrow }: BtnProps) {
  const cls = `l7-btn l7-btn-${kind}${lg ? " l7-btn-lg" : ""} l3-btn`;
  const inner = <>{children}{(arrow ?? kind === "primary") && <Icon d={P.arrow} size={16} />}</>;
  if (href && href.startsWith("/")) return <Link className={cls} href={href}>{inner}</Link>;
  if (href) return <a className={cls} href={href}>{inner}</a>;
  return <button type="button" className={cls} onClick={onClick}>{inner}</button>;
}

const Words = ({ text, accent }: { text: string; accent?: string }) => <TypedText text={text} accent={accent} accentClass="l3-accent" />;

function Head({ kicker, title, accent, lead, center = false }: { kicker: string; title: string; accent?: string; lead?: string; center?: boolean }) {
  return (
    <Reveal className={`l3-head${center ? " l3-head-c" : ""}`}>
      <span className="l3-kicker"><i />{kicker}</span>
      <h2 className="l3-h2"><Words text={title} accent={accent} /></h2>
      {lead && <p className="l3-lead">{lead}</p>}
    </Reveal>
  );
}

/* ================================================================ 1. HERO */

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", String(((e.clientX - r.left) / r.width - 0.5) * 2));
    ref.current.style.setProperty("--my", String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  return (
    <section className="l3-hero" id="top" ref={ref} onPointerMove={onMove}>
      <Scene kind="core" className="l3-hero-scene" shiftDesktop={0.95} />
      <div className="l3-hero-shade" aria-hidden="true" />
      <div className="lpx-container l3-hero-in">
        <div className="l3-hero-copy">
          <Reveal><span className="l3-badge"><span className="l7-dot" /> ZORFLY · Mistake Finding Assessment Software</span></Reveal>
          <h1 className="l3-h1"><Words text="Find workplace mistakes" accent="before they cost you." /></h1>
          <Reveal delay={0.12}>
            <p className="l3-hero-lead">
              Zorfly is a multi-tenant platform for assessing, training and recruiting talent. Test grammar, spelling, formatting and attention to detail,
              then close the gaps with targeted learning.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="l3-actions">
            <Btn lg href={DEMO_URL}>Request a Demo</Btn>
            <Btn lg kind="ghost" onClick={() => scrollToId("showcase")}>Explore the Platform</Btn>
          </Reveal>
          <Reveal delay={0.24}>
            <ul className="l3-ticks">
              <li><Icon d={P.check} size={15} /> Webcam proctoring</li>
              <li><Icon d={P.check} size={15} /> Automated scoring</li>
              <li><Icon d={P.check} size={15} /> Isolated company workspaces</li>
            </ul>
          </Reveal>
        </div>
      </div>

      {/* floating panels (illustrative; no figures) */}
      <div className="l3-holo l3-holo-a" aria-hidden="true">
        <span className="l3-holo-ok"><Icon d={P.build} size={14} /></span>
        <span><b>Find the mistakes</b><small>Grammar · spelling · formatting</small></span>
      </div>
      <div className="l3-holo l3-holo-b" aria-hidden="true">
        <b>One platform, six components</b>
        {["Assessment", "Learning", "Recruitment", "Reporting"].map((s, i) => (
          <span key={s} className="l3-bar"><em>{s}</em><i style={{ ["--w" as string]: `${[88, 72, 80, 64][i]}%`, animationDelay: `${i * 0.25}s` }} /></span>
        ))}
        <small>Illustrative</small>
      </div>
      <div className="l3-holo l3-holo-c" aria-hidden="true">
        <span className="l3-holo-ok"><Icon d={P.camera} size={14} /></span>
        <span><b>Webcam proctoring</b><small>Anti-cheating controls</small></span>
      </div>
      <button type="button" className="l3-scrollcue" onClick={() => scrollToId("demo")} aria-label="Scroll to the interactive demo"><i /></button>
    </section>
  );
}

const TICKER = ["Grammar assessments", "Spelling assessments", "Formatting assessments", "Attention to detail", "Image and document faults", "Video faults", "Shared question bank", "Test builder", "Webcam proctoring", "Anti-cheating controls", "Automated scoring", "Learning paths", "Recruitment drives", "Dashboards and exports", "Certificates", "Database-level data isolation"];

function Ticker() {
  return (
    <div className="l3-ticker" aria-label="Zorfly capabilities">
      <div className="l3-ticker-track">
        {[...TICKER, ...TICKER].map((t, i) => <span key={i} aria-hidden={i >= TICKER.length}>{t}</span>)}
      </div>
    </div>
  );
}

/* ====================================================== 2. INTERACTIVE DEMO */

type Tok = { t: string; bug?: { kind: string; fix: string } };
const PASSAGE: Tok[] = [
  { t: "Please" }, { t: "send" }, { t: "the" }, { t: "recieved", bug: { kind: "Spelling", fix: "received" } }, { t: "invoices" }, { t: "to" }, { t: "the" }, { t: "finance" }, { t: "team" }, { t: "by" },
  { t: "fryday", bug: { kind: "Spelling", fix: "Friday" } }, { t: "." }, { t: "Their", bug: { kind: "Grammar", fix: "There" } }, { t: "is" }, { t: "no" }, { t: "need" }, { t: "to" }, { t: "attach" }, { t: "the" }, { t: "draft" }, { t: "." },
];
const BUGS = PASSAGE.map((p, i) => (p.bug ? i : -1)).filter((i) => i >= 0);

function Demo() {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.45 });
  const [found, setFound] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const [auto, setAuto] = useState(true);
  const timers = useRef<number[]>([]);
  const reduced = useReducedMotion();

  const stop = useCallback(() => { timers.current.forEach((t) => clearTimeout(t)); timers.current = []; }, []);
  useEffect(() => stop, [stop]);

  // Plays by itself once when it scrolls into view; "Try it yourself" resets and hands over control.
  useEffect(() => {
    if (!seen || !auto) return;
    BUGS.forEach((b, i) => timers.current.push(window.setTimeout(() => setFound((f) => (f.includes(b) ? f : [...f, b])), reduced ? 0 : 700 + i * 800)));
    return stop;
  }, [seen, auto, reduced, stop]);

  const pick = (i: number) => {
    stop();
    setAuto(false);
    if (PASSAGE[i].bug) setFound((f) => (f.includes(i) ? f : [...f, i]));
    else { setWrong(i); timers.current.push(window.setTimeout(() => setWrong(null), 700)); }
  };
  const retry = () => { stop(); setAuto(false); setFound([]); setWrong(null); };
  const done = found.length === BUGS.length;

  return (
    <section className="l3-sec l3-discover" id="demo" ref={box}>
      <div className="lpx-container">
        <Head kicker="Interactive demo" title="Spot the mistakes." accent="That is the whole test." lead="Mistake finding tests ask people to find the errors in a piece of work. Click the words you think are wrong, or watch it play." />
        <div className="l3-disc-grid">
          <Reveal className="l3-panel zd-card">
            <div className="zd-top"><b>Find the mistakes</b><span className="zm-tag">Illustrative</span></div>
            <p className="zd-passage" aria-label="Passage to check. Click a word to flag it as a mistake.">
              {PASSAGE.map((p, i) => {
                const hit = found.includes(i);
                return (
                  <span key={i}>
                    <button type="button" className={`zd-w${hit ? " is-hit" : ""}${wrong === i ? " is-miss" : ""}`} data-kind={hit ? p.bug?.kind : undefined} onClick={() => pick(i)} aria-pressed={hit} disabled={hit}>{p.t}</button>
                    {PASSAGE[i + 1]?.t === "." ? "" : " "}
                  </span>
                );
              })}
            </p>
            <div className="l3-panel-actions">
              <Btn onClick={retry} arrow={false}>{found.length ? "Try it yourself" : "Start"}</Btn>
              <span className="zd-count" aria-live="polite">{found.length} of {BUGS.length} found{done ? ". All found." : ""}</span>
            </div>
            <p className="l3-note">Illustrative example. Real tests are built by your team from the shared question bank.</p>
          </Reveal>
          <div className="l3-disc-ui">
            <div className="l3-results" aria-live="polite">
              <div className="l3-results-head"><span><Icon d={P.check} size={16} /> What was found</span><small>{done ? "Every mistake flagged" : "Waiting for flags"}</small></div>
              <ul>
                {BUGS.map((b) => (
                  <li key={b} data-on={found.includes(b)}>
                    <span className="l3-av"><Icon d={P.build} size={16} /></span>
                    <span className="l3-row-main"><b>{PASSAGE[b].bug!.kind} mistake</b><small>{PASSAGE[b].t} → {PASSAGE[b].bug!.fix}</small></span>
                    <span className="l3-chip l3-chip-ok"><Icon d={P.check} size={12} /> Found</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="l3-cta-row"><Btn href={DEMO_URL}>See It On Your Own Material</Btn></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================= 3. THE ENGINE (scroll) */

const STAGES = [
  { key: "build", icon: P.build, name: "Build", body: "Draw questions from the shared question bank and assemble a test in the test builder. Formats range from multiple choice to practical exercises that find faults in images, documents or video.", rows: [["Question bank", "Shared across your tests"], ["Test builder", "Compose assessments"], ["Formats", "Multiple choice, image, document, video"]] },
  { key: "assign", icon: P.calendar, name: "Assign", body: "Assign assessments to people in your org chart, or schedule them in advance. Automated reminders help people take the test when they are expected to.", rows: [["Org chart", "Teams and reporting lines"], ["Scheduling", "Assign now or later"], ["Reminders", "Sent automatically"]] },
  { key: "score", icon: P.camera, name: "Proctor & score", body: "Participants take the test with anti-cheating controls and webcam proctoring. Scoring is automated, with results, reviews and retakes where your company wants them.", rows: [["Proctoring", "Webcam and anti-cheating controls"], ["Scoring", "Automated"], ["Retakes", "If your company allows them"]] },
  { key: "learn", icon: P.route, name: "Learn & report", body: "Capability gaps point people to targeted learning materials. Dashboards, analytics, scheduled report emails, exports and certificates keep everyone informed.", rows: [["Learning", "Material library and learning paths"], ["Reporting", "Dashboards, analytics and exports"], ["Certificates", "Issued for completed assessments"]] },
] as const;

function Engine() {
  const stage = useRef(0);
  const [cur, setCur] = useState(0);
  const arts = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          const i = Number((e.target as HTMLElement).dataset.i);
          stage.current = i;
          setCur(i);
        }
      }),
      { rootMargin: "-42% 0px -42% 0px" },
    );
    arts.current.forEach((a) => a && io.observe(a));
    return () => io.disconnect();
  }, []);
  return (
    <section className="l3-sec l3-engine" id="engine">
      <div className="lpx-container">
        <Head kicker="The assessment engine" title="From first question to" accent="targeted learning." lead="Every assessment flows through four stages. Scroll to watch the engine change as the work moves through it." />
        <div className="l3-engine-grid">
          <div className="l3-engine-sticky">
            <Scene kind="core" stage={stage} className="l3-engine-scene" />
            <ol className="l3-rail" aria-label="Engine stages">
              {STAGES.map((s, i) => <li key={s.key} data-on={i === cur}><i />{s.name}</li>)}
            </ol>
          </div>
          <div className="l3-engine-steps">
            {STAGES.map((s, i) => (
              <article key={s.key} data-i={i} ref={(el) => { arts.current[i] = el; }} className="l3-stage" data-on={i === cur}>
                <h3><Icon d={s.icon} size={22} /> {s.name}</h3>
                <p>{s.body}</p>
                <div className="l3-mini">
                  {s.rows.map(([k, t]) => <div key={k}><span className="l3-ok"><Icon d={P.check} size={13} /></span><b>{k}</b><small>{t}</small></div>)}
                  <p className="l3-note">Illustrative layout of documented features.</p>
                </div>
              </article>
            ))}
            <div className="l3-cta-row">
              <Btn onClick={() => scrollToId("showcase")}>Explore Every Component</Btn>
              <Btn kind="ghost" href="/company/how-it-works">Read How It Works</Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================ 4. COMPONENT SHOWCASE (tabs) */

type Tab = { key: string; label: string; icon: string; title: string; body: string; rows?: [string, string][]; test?: boolean; href: string };
const TABS: Tab[] = [
  { key: "mistakes", label: "Mistake finding", icon: P.build, title: "Mistake finding assessments", body: "Tests evaluate the everyday errors that slip through work: grammatical, spelling, formatting and attention-to-detail mistakes.", test: true, href: "/mistake-finding-assessments" },
  { key: "bank", label: "Question bank", icon: P.layers, title: "Question bank and test builder", body: "A shared question bank and a builder for composing tests, in formats from multiple choice to image, document and video faults.", rows: [["Source", "Shared question bank"], ["Builder", "Compose tests from the bank"], ["Formats", "Multiple choice · image · document · video"]], href: "/question-bank-and-test-builder" },
  { key: "proctor", label: "Proctoring", icon: P.camera, title: "Webcam proctoring and anti-cheating", body: "Assessments can be proctored by webcam and protected by anti-cheating controls, for employees and candidates alike.", rows: [["Webcam", "Proctoring"], ["Controls", "Anti-cheating"], ["Applies to", "Employees and candidates"]], href: "/proctoring-and-anti-cheating" },
  { key: "learning", label: "Learning", icon: P.book, title: "Learning and learning paths", body: "A material library, learning paths, graded learning tests and a practice mode, with individual progress tracking.", rows: [["Library", "Learning materials"], ["Paths", "Learning paths"], ["Practice", "Practice mode and graded tests"]], href: "/learning-and-learning-paths" },
  { key: "recruit", label: "Recruitment", icon: P.users, title: "Recruitment on the same system", body: "Extend proctored assessments to hiring with recruitment drives, a candidate portal, invite-only access, public application links and ranked results.", rows: [["Drives", "Recruitment drives"], ["Access", "Invite-only or public links"], ["Results", "Ranked results"]], href: "/recruitment" },
  { key: "reporting", label: "Reporting", icon: P.chart, title: "Reporting and analytics", body: "Dashboards, analytics, scheduled report emails and data exports.", rows: [["Dashboards", "Across assessments"], ["Emails", "Scheduled report emails"], ["Exports", "Data exports"]], href: "/reporting-and-analytics" },
  { key: "certs", label: "Certificates", icon: P.award, title: "Certifications and scheduling", body: "Schedule assessments, send automated reminders and issue certificates.", rows: [["Scheduling", "Plan assessments ahead"], ["Reminders", "Automated"], ["Certificates", "Issued on completion"]], href: "/certifications-and-scheduling" },
  { key: "master", label: "Master Panel", icon: P.building, title: "Master Panel for operators", body: "Platform operators manage companies, plans, billing, email, AI and audit logs.", rows: [["Companies", "Tenants and workspaces"], ["Commercial", "Plans and billing"], ["Platform", "Email, AI and audit logs"]], href: "/master-panel" },
  { key: "access", label: "Access control", icon: P.key, title: "Access control and data isolation", body: "Role and permission based access, with complete database-level data isolation for every company.", rows: [["Access", "Roles and permissions"], ["Isolation", "Database-level, per company"], ["Workspaces", "Fully isolated"]], href: "/access-control-and-data-isolation" },
];

function TabView({ t, big = false }: { t: Tab; big?: boolean }) {
  return (
    <div className="l3-frame l3-frame-lg">
      <div className="l7-chrome"><i /><i /><i /><span>Zorfly · {t.label}</span></div>
      {t.test ? (
        <div className="l3-ill"><TestMock big={big} /><p className="l3-note">Illustrative layout built from Zorfly&apos;s documented features.</p></div>
      ) : (
        <div className="l3-ill">
          <div className="l3-ill-head"><span className="l3-card-ico"><Icon d={t.icon} /></span><b>{t.title}</b></div>
          {t.rows!.map(([k, x]) => <div key={k} className="l3-ill-row"><small>{k}</small><b>{x}</b></div>)}
          <p className="l3-note">Illustrative layout built from Zorfly&apos;s documented features.</p>
        </div>
      )}
    </div>
  );
}

function Showcase({ tab, setTab }: { tab: string; setTab: (k: string) => void }) {
  const t = TABS.find((x) => x.key === tab) ?? TABS[0];
  const tilt = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !tilt.current) return;
    const r = tilt.current.getBoundingClientRect();
    tilt.current.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`);
    tilt.current.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 5}deg`);
  };
  const onKey = (e: KeyboardEvent) => {
    const i = TABS.findIndex((x) => x.key === tab);
    const n = e.key === "ArrowDown" || e.key === "ArrowRight" ? i + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? i - 1 : null;
    if (n === null) return;
    e.preventDefault();
    const k = TABS[(n + TABS.length) % TABS.length].key;
    setTab(k);
    document.getElementById(`l3-tab-${k}`)?.focus();
  };
  return (
    <section className="l3-sec l3-showcase" id="showcase">
      <div className="lpx-container">
        <Head kicker="The complete platform" title="Every part of Zorfly," accent="one click away." lead="Pick a component and the panel changes with it. The screens are illustrations of documented features, not screenshots." />
        <div className="l3-show-grid">
          <div className="l3-tabs" role="tablist" aria-label="Zorfly components" aria-orientation="vertical" onKeyDown={onKey}>
            {TABS.map((x) => (
              <button key={x.key} id={`l3-tab-${x.key}`} type="button" role="tab" aria-selected={x.key === tab} aria-controls="l3-tabpanel" tabIndex={x.key === tab ? 0 : -1} onClick={() => setTab(x.key)}>
                <Icon d={x.icon} size={17} /><span>{x.label}</span>
              </button>
            ))}
          </div>
          <div className="l3-show-stage" id="l3-tabpanel" role="tabpanel" aria-labelledby={`l3-tab-${t.key}`} ref={tilt} onPointerMove={onMove} onPointerLeave={() => { tilt.current?.style.setProperty("--ry", "0deg"); tilt.current?.style.setProperty("--rx", "0deg"); }}>
            <div className="l3-show-glow" aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.div key={t.key} className="l3-show-card" initial={{ opacity: 0, y: 18, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: EASE }}>
                <Zoom alt={`Zorfly ${t.label} illustration`} big={<TabView t={t} big />}>
                  <TabView t={t} />
                </Zoom>
                <div className="l3-show-copy">
                  <h3>{t.title}</h3>
                  <p>{t.body}</p>
                  <small><Link href={t.href} className="l3-inline">Read more about {t.label.toLowerCase()} →</Link></small>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="l3-cta-row l3-cta-c">
          <Btn href={DEMO_URL}>Try It With Your Team</Btn>
          <Btn kind="ghost" href="/assessment-platform">Explore The Assessment Platform</Btn>
        </div>
      </div>
    </section>
  );
}

/* ============================================ 5. PLATFORM SERVICES (hub) */

const HUB = [
  { name: "Servexa support", icon: P.support, tag: "Integration", body: "The one named integration: Servexa, used for support and managed at platform level." },
  { name: "Integration management", icon: P.grid, tag: "Master Panel", body: "Platform operators oversee integrations in the Master Panel." },
  { name: "Email", icon: P.mail, tag: "Configuration", body: "A platform-level configuration area for email, managed by operators." },
  { name: "AI", icon: P.spark, tag: "Configuration", body: "A platform-level configuration area for AI, managed by operators." },
  { name: "Data exports", icon: P.download, tag: "Move data", body: "Exports are a way to move information into your own tools." },
  { name: "Audit logs", icon: P.log, tag: "Master Panel", body: "Audit logs in the Master Panel help trace changes at platform level." },
];

function Integrations() {
  const labels = useRef<(HTMLElement | null)[]>([]);
  return (
    <section className="l3-sec l3-integ" id="integrations">
      <div className="lpx-container">
        <Head kicker="Integrations" title="Connected at the" accent="platform level." lead="Integrations in Zorfly are managed by platform operators in the Master Panel. Servexa is the only named integration; if you need a specific connection, ask us rather than assume it exists." />
      </div>
      <Scene kind="hub" labels={labels} count={HUB.length} className="l3-hub-scene">
        <div className="l3-hub-labels" aria-hidden="true">
          {HUB.map((h, i) => (
            <span key={h.name} className="l3-hub-label" ref={(el) => { labels.current[i] = el; }}><Icon d={h.icon} size={15} />{h.name}</span>
          ))}
        </div>
        <div className="l3-hub-core" aria-hidden="true">ZORFLY</div>
      </Scene>
      <div className="lpx-container">
        <ul className="l3-hub-list">
          {HUB.map((h) => (
            <li key={h.name}>
              <span className="l3-hub-ico"><Icon d={h.icon} size={20} /></span>
              <div><b>{h.name}</b> <em>{h.tag}</em><p>{h.body}</p></div>
            </li>
          ))}
        </ul>
        <div className="l3-cta-row l3-cta-c"><Btn href="/integrations">Explore Integrations</Btn></div>
      </div>
    </section>
  );
}

/* ================================================== 6. HOW IT WORKS (pinned) */

const FLOW = [
  { n: "Build", icon: P.build, body: "Draw questions from the shared question bank and compose a test in the builder." },
  { n: "Assign", icon: P.calendar, body: "Assign assessments to people in your org chart, or schedule them with automated reminders." },
  { n: "Score", icon: P.camera, body: "Participants test under webcam proctoring and anti-cheating controls. Scoring is automated." },
  { n: "Learn", icon: P.route, body: "Capability gaps point to targeted learning materials for the right people." },
  { n: "Report", icon: P.chart, body: "Dashboards, analytics, scheduled report emails and exports keep your team informed." },
];

function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [s, setS] = useState(0);
  useMotionValueEvent(p, "change", (v) => setS(Math.max(0, Math.min(FLOW.length - 1, Math.floor(v * FLOW.length * 0.999)))));
  const x = useTransform(p, [0, 1], [-225, 225]);
  const bar = useTransform(p, [0, 1], ["0%", "100%"]);
  const hue = useTransform(p, [0, 0.5, 1], ["rgb(23 115 106 / .25)", "rgb(34 211 238 / .14)", "rgb(110 231 183 / .16)"]);
  const f = FLOW[s];
  return (
    <section className="l3-how" id="how-it-works" ref={ref}>
      <div className="l3-how-pin">
        <motion.div className="l3-how-bg" style={{ background: hue }} aria-hidden="true" />
        <span className="l3-how-ghost" aria-hidden="true">{f.n}</span>
        <div className="lpx-container l3-how-in">
          <div className="l3-how-copy">
            <span className="l3-kicker"><i />How Zorfly works</span>
            <h2 className="l3-h2"><Words text="One loop." accent="Five steps." /></h2>
            <ol className="l3-how-list">
              {FLOW.map((x, i) => <li key={x.n} data-on={i === s} data-done={i < s}><span><Icon d={x.icon} size={16} /></span><b>{x.n}</b></li>)}
            </ol>
            <AnimatePresence mode="wait">
              <motion.p key={s} className="l3-how-body" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>{f.body}</motion.p>
            </AnimatePresence>
            <div className="l3-cta-row"><Btn href={DEMO_URL}>Start With A Demo</Btn></div>
          </div>
          <div className="l3-how-visual">
            <div className="l3-track-wrap" aria-hidden="true">
              <div className="l3-track">
                {FLOW.map((_, i) => <span key={i} className="l3-plat" data-on={i <= s} style={{ transform: `translate3d(${i * 112 - 225}px,0,0)` }}><i /></span>)}
                <span className="l3-beam" />
                <motion.div className="l3-leadcard" style={{ x }}>
                  <span className="l3-av"><Icon d={P.build} size={15} /></span>
                  <span><b>Assessment</b><small>{f.n}</small></span>
                </motion.div>
              </div>
            </div>
            <div className="l3-frame l3-how-shot">
              <div className="l7-chrome"><i /><i /><i /><span>Zorfly · {f.n}</span></div>
              <AnimatePresence mode="wait">
                <motion.div key={s} className="l3-ill" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <div className="l3-ill-head"><span className="l3-card-ico"><Icon d={f.icon} /></span><b>{f.n}</b></div>
                  <div className="l3-ill-row"><small>Step</small><b>{s + 1} of {FLOW.length}</b></div>
                  <p className="l3-note">Illustrative. Steps follow Zorfly&apos;s documented workflow.</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="l3-prog"><motion.i style={{ width: bar }} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ====================================================== 7. BEFORE vs AFTER */

const BEFORE = ["Tests marked by hand", "Results left in a spreadsheet", "No way to know who really took the test", "Training that is not tied to test results"];
const AFTER = ["Automated scoring", "Dashboards, analytics and exports", "Webcam proctoring and anti-cheating controls", "Capability gaps that point to targeted learning"];

function Compare() {
  const [pos, setPos] = useState(92);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const seen = useInView(box, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!seen) return;
    if (reduced) {
      const r = requestAnimationFrame(() => setPos(50));
      return () => cancelAnimationFrame(r);
    }
    let raf = 0;
    const t0 = performance.now() + 250;
    const step = (n: number) => {
      const k = Math.min(1, Math.max(0, (n - t0) / 1400));
      setPos(92 - 42 * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, reduced]);
  const set = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <section className="l3-sec l3-compare" id="compare">
      <div className="lpx-container">
        <Head center kicker="Before vs after" title="Manual checking" accent="vs. Zorfly." lead="Drag the handle to move from scattered results to one organised workflow." />
        <Reveal>
          <div className="l3-split" ref={box} onPointerDown={(e) => { drag.current = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); set(e.clientX); }} onPointerMove={(e) => drag.current && set(e.clientX)} onPointerUp={() => (drag.current = false)} onPointerCancel={() => (drag.current = false)}>
            <div className="l3-side l3-after">
              <span className="l3-side-tag"><span className="l7-mark l7-mark-sm">Z</span> With Zorfly</span>
              <ul>{AFTER.map((a) => <li key={a}><span className="l3-ok"><Icon d={P.check} size={13} /></span>{a}</li>)}</ul>
              <div className="l3-tidy" aria-hidden="true">{[0, 1].map((i) => <span key={i}><Icon d={P.check} size={14} /><b /><em /></span>)}</div>
            </div>
            <div className="l3-side l3-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <span className="l3-side-tag">Without Zorfly</span>
              <ul>{BEFORE.map((b) => <li key={b}><span className="l3-x">×</span>{b}</li>)}</ul>
              <div className="l3-mess" aria-hidden="true">{["Results.xlsx", "Copy of Results (2)", "marks_final_v3"].map((n, i) => <span key={n} style={{ ["--i" as string]: i }}>{n}</span>)}</div>
            </div>
            <div className="l3-handle" role="slider" tabIndex={0} aria-label="Compare without and with Zorfly" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)} style={{ left: `${pos}%` }} onKeyDown={(e) => { if (e.key === "ArrowLeft") setPos((v) => Math.max(4, v - 6)); if (e.key === "ArrowRight") setPos((v) => Math.min(96, v + 6)); }}>
              <span><Icon d="M9 6l-6 6 6 6M15 6l6 6-6 6" size={16} /></span>
            </div>
          </div>
        </Reveal>
        <div className="l3-cta-row l3-cta-c"><Btn href={DEMO_URL}>Replace The Spreadsheet</Btn></div>
      </div>
    </section>
  );
}

/* =================================================== 8. WHO IT IS FOR */

const AUDIENCE = [
  { icon: P.book, name: "Training leads", body: "Find capability gaps with mistake finding tests, then point people to targeted learning materials." },
  { icon: P.users, name: "HR and hiring teams", body: "Extend proctored assessments to recruitment with public application links, invite-only access and ranked results." },
  { icon: P.shield, name: "Quality managers", body: "Test the grammar, spelling, formatting and attention to detail that quality depends on." },
  { icon: P.build, name: "Assessment owners", body: "Build tests from the shared question bank, assign them and review the results." },
  { icon: P.building, name: "Platform operators", body: "Manage companies, plans, billing, email, AI and audit logs in the Master Panel." },
];

function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !el.current) return;
    const r = el.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.current.style.setProperty("--ry", `${x * 14}deg`);
    el.current.style.setProperty("--rx", `${-y * 14}deg`);
    el.current.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.current.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const leave = () => ["--rx", "--ry"].forEach((k) => el.current?.style.setProperty(k, "0deg"));
  return <div ref={el} className={className} onPointerMove={move} onPointerLeave={leave}>{children}</div>;
}

function Audience() {
  return (
    <section className="l3-sec l3-aud" id="audience">
      <div className="lpx-container">
        <Head kicker="Who it is for" title="Built for teams that" accent="care about accuracy." />
        <div className="l3-aud-grid">
          {AUDIENCE.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.06} className="l3-aud-cell">
              <Tilt className="l3-aud-card">
                <span className="l3-aud-ico"><Icon d={a.icon} size={26} /></span>
                <h3>{a.name}</h3>
                <p>{a.body}</p>
                <span className="l3-aud-glow" aria-hidden="true" />
              </Tilt>
            </Reveal>
          ))}
        </div>
        <div className="l3-cta-row l3-cta-c"><Btn href={CONTACT_URL}>Find Your Use Case</Btn></div>
      </div>
    </section>
  );
}

/* ============================================================ 9. PRICING */

function Plans() {
  const cards = [
    { icon: P.building, t: "Managed with you", b: "Plans are managed centrally by platform operators through the Master Panel and applied to your company's workspace." },
    { icon: P.mail, t: "No published prices", b: "We do not publish prices on this website. Nothing here is a quote; terms are agreed directly with Zorfly." },
    { icon: P.award, t: "Fair price policy", b: "A country-based Fair Price Guarantee is in draft. Rates are to be confirmed and none are claimed yet." },
  ];
  return (
    <section className="l3-sec l3-pricing" id="pricing">
      <div className="lpx-container">
        <Head center kicker="Pricing" title="Plans that fit" accent="your scope." lead="A single price list would mislead a team testing proofreading in one department and an organisation running proctored tests, learning and recruitment at once. Talk to us and we will tell you what applies." />
        <div className="zp-plans">
          {cards.map((c, i) => (
            <Reveal key={c.t} delay={i * 0.07} className="zp-plan">
              <span className="l3-card-ico"><Icon d={c.icon} /></span>
              <h3>{c.t}</h3>
              <p>{c.b}</p>
            </Reveal>
          ))}
        </div>
        <div className="l3-cta-row l3-cta-c">
          <Btn href={CONTACT_URL}>Contact Us About Pricing</Btn>
          <Btn kind="ghost" href="/pricing-and-plans">How Pricing Works</Btn>
          <Btn kind="ghost" href="/pricing-and-plans/fair-price-guarantee" arrow={false}>Fair Price Guarantee (Draft)</Btn>
        </div>
      </div>
    </section>
  );
}

/* ============================================================== 10. FAQ */

const FAQ_ITEMS = [
  { q: "What is Zorfly?", a: "Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent. It is designed specifically as Mistake Finding Assessment Test software." },
  { q: "What kinds of mistakes can a test evaluate?", a: "Tests can evaluate common workplace errors, including grammatical, spelling, formatting and attention-to-detail mistakes." },
  { q: "Can candidates take the same proctored tests?", a: "Yes. The same proctored assessments can be extended to recruitment through public application links, with a candidate portal and ranked results." },
  { q: "Is each company's data separate?", a: "Yes. Every company works in a fully isolated workspace with complete database-level data isolation." },
  { q: "Where can I see prices?", a: "Prices are not published on this website. Contact us to discuss what applies to your organisation." },
  { q: "Who sets up my plan?", a: "Platform operators manage plans for companies through the Master Panel." },
];

function Faq() {
  return (
    <section className="l3-sec l3-faq" id="faq">
      <div className="lpx-container zp-faq">
        <Head center kicker="FAQ" title="Questions About" accent="Zorfly." />
        <div className="zp-faq-list">
          {FAQ_ITEMS.map((f) => (
            <details key={f.q} className="zp-faq-item">
              <summary>{f.q}<span className="zp-faq-plus" aria-hidden="true">+</span></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========================================================== 11. FINAL CTA */

function FinalCta() {
  return (
    <section className="l3-final" id="get-started">
      <Scene kind="core" className="l3-final-scene" />
      <div className="l3-final-shade" aria-hidden="true" />
      <div className="l3-chip-float l3-cf-a" aria-hidden="true"><Icon d={P.build} size={14} /> Mistake found</div>
      <div className="l3-chip-float l3-cf-b" aria-hidden="true"><Icon d={P.camera} size={14} /> Proctored</div>
      <div className="l3-chip-float l3-cf-c" aria-hidden="true"><Icon d={P.check} size={14} /> Scored automatically</div>
      <div className="lpx-container l3-final-in">
        <Reveal>
          <span className="l3-kicker"><i />Get started</span>
          <h2 className="l3-h2 l3-final-h"><Words text="Ready to start" accent="finding mistakes?" /></h2>
          <p className="l3-lead">Talk to us about your assessment, training or recruitment needs, or sign in to your workspace.</p>
          <div className="l3-actions l3-actions-c">
            <Btn lg href={DEMO_URL}>Request a Demo</Btn>
            <Btn lg kind="ghost" href={APP_LOGIN_URL} arrow={false}>Sign In</Btn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------- sticky CTA */

function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => {
      const y = window.scrollY;
      const nearEnd = window.innerHeight + y > document.documentElement.scrollHeight - 1100;
      setShow(y > 700 && !nearEnd);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div className="l7-sticky" data-show={show} aria-hidden={!show}>
      <span className="l7-sticky-text"><span className="l7-dot" /> Find workplace mistakes before they cost you</span>
      <div className="l7-sticky-actions">
        <button type="button" className="l7-btn l7-btn-ghost" tabIndex={show ? 0 : -1} onClick={() => scrollToId("pricing")}>Pricing</button>
        <Link className="l7-btn l7-btn-primary" tabIndex={show ? 0 : -1} href={DEMO_URL}>Request a Demo</Link>
      </div>
    </div>
  );
}

export function ZorflyPage() {
  const [tab, setTab] = useState("mistakes");
  const explore = () => scrollToId("showcase");
  return (
    <div className="l7 l3 zp">
      <Hero />
      <Ticker />
      <Demo />
      <Engine />
      <Showcase tab={tab} setTab={setTab} />
      <Integrations />
      <HowItWorks />
      <Compare />
      <Audience />
      <Plans />
      <Faq />
      <FinalCta />
      <ZorflyFooter />
      <StickyCta />
      <PromoPopup onExplore={explore} />
    </div>
  );
}
