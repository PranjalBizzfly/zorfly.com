"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronUp, Loader2, MessageCircleQuestion, Minus, Send, ShieldCheck } from "lucide-react";
import { CATEGORIES, LIMITS, validateSubmission, type SubmitErrors } from "@/lib/ama/types";
import "./ama-widget.css";

export const OPEN_AMA_EVENT = "zorfly:open-ama";

type Answer = { question: string; answer: string };
type Msg = { id: number; from: "bot" | "me"; text: string; links?: Answer[]; error?: boolean };

const WELCOME: Msg = {
  id: 0,
  from: "bot",
  text: "Hi! Ask me anything about Zorfly, assessments, proctoring, recruitment, reporting or pricing. Selected questions are reviewed, answered and published.",
};

/** Floating chatbot over the existing AMA backend (POST /api/ama/questions, GET for published answers). */
export function AmaWidget() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([WELCOME]);
  const [text, setText] = useState("");
  const [category, setCategory] = useState<string>("");
  const [anonymous, setAnonymous] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [sending, setSending] = useState(false);
  const [serverErr, setServerErr] = useState<SubmitErrors>({});
  const [shown, setShown] = useState<Partial<Record<keyof SubmitErrors, boolean>>>({});
  const mark = (k: keyof SubmitErrors) => setShown((p) => (p[k] ? p : { ...p, [k]: true }));
  const busy = useRef(false);
  const idRef = useRef(1);
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const live = validateSubmission({ question: text, category, name, email, anonymous }).errors;
  const FRIENDLY: Record<keyof SubmitErrors, string> = {
    question: text.trim().length < LIMITS.questionMin && text.trim() ? `Add a few more words (${LIMITS.questionMin - text.trim().length} more characters needed).` : "",
    name: "Use letters only, e.g. Priya Shah.",
    email: "Enter a valid email, e.g. name@company.com.",
    category: "Please choose a category.",
  };
  const errors: SubmitErrors = {};
  (Object.keys(live) as (keyof SubmitErrors)[]).forEach((k) => {
    if (shown[k]) errors[k] = serverErr[k] ?? (FRIENDLY[k] || live[k]);
  });
  (Object.keys(serverErr) as (keyof SubmitErrors)[]).forEach((k) => {
    if (serverErr[k] && shown[k] && !errors[k]) errors[k] = serverErr[k];
  });

  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener(OPEN_AMA_EVENT, on);
    return () => window.removeEventListener(OPEN_AMA_EVENT, on);
  }, []);
  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 250);
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [msgs, open]);

  if (path.startsWith("/ama") || path.startsWith("/admin")) return null;

  const push = (m: Omit<Msg, "id">) => setMsgs((p) => [...p, { ...m, id: idRef.current++ }]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (busy.current) return;
    const payload = { question: text, category, name: anonymous ? "" : name, email: anonymous ? "" : email, anonymous, website: "" };
    const v = validateSubmission(payload);
    setServerErr({});
    setShown({ question: true, category: true, name: true, email: true });
    if (!v.ok) {
      if (v.errors.category || v.errors.name || v.errors.email) setDetailsOpen(true);
      (v.errors.name || v.errors.email ? nameRef.current : v.errors.category ? null : input.current)?.focus();
      return;
    }
    busy.current = true;
    setSending(true);
    const asked = text.trim();
    push({ from: "me", text: asked });
    setText("");
    setShown({});
    try {
      const res = await fetch("/api/ama/questions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const json = (await res.json().catch(() => ({}))) as { error?: string; fields?: SubmitErrors };
      if (!res.ok) {
        setText(asked); // keep the visitor's words so nothing is lost
        if (json.fields) { setServerErr(json.fields); setShown({ question: true, category: true, name: true, email: true }); }
        push({ from: "bot", error: true, text: json.error ?? "Something went wrong. Please try again." });
      } else {
        let links: Answer[] | undefined;
        try {
          const r = await fetch(`/api/ama/questions?limit=2&q=${encodeURIComponent(asked.slice(0, 60))}`);
          const d = (await r.json()) as { items?: Answer[] };
          if (d.items?.length) links = d.items;
        } catch {
          /* published answers are optional */
        }
        push({ from: "bot", text: "Thank you! Your question was submitted and will be reviewed before anything is published." + (links ? " These published answers may help meanwhile:" : ""), links });
      }
    } catch {
      setText(asked);
      push({ from: "bot", error: true, text: "Network error. Please check your connection and try again." });
    } finally {
      busy.current = false;
      setSending(false);
    }
  }

  return (
    <div className="amaw">
      <section className={`amaw-panel ${open ? "is-open" : ""}`} role="dialog" aria-label="Ask Me Anything" aria-hidden={!open} inert={!open}>
        <header className="amaw-head">
          <span className="amaw-av"><MessageCircleQuestion aria-hidden="true" /></span>
          <span className="amaw-ht"><b>Ask Me Anything</b><small>Zorfly Assessment Platform</small></span>
          <button type="button" className="amaw-x" aria-label="Minimise chat" onClick={() => setOpen(false)}><Minus aria-hidden="true" /></button>
        </header>
        <div className="amaw-log" role="log" aria-live="polite">
          {msgs.map((m) => (
            <div key={m.id} className={`amaw-m ${m.from === "me" ? "me" : "bot"} ${m.error ? "err" : ""}`}>
              <p>{m.text}</p>
              {m.links?.map((l) => (
                <details key={l.question} className="amaw-a"><summary>{l.question}</summary><p>{l.answer}</p></details>
              ))}
              {m.links && <Link href="/ama#answers" className="amaw-more">See all answers</Link>}
            </div>
          ))}
          {sending && <div className="amaw-m bot"><Loader2 className="amaw-spin" aria-label="Sending" /></div>}
          <div ref={end} />
        </div>
        <form className="amaw-form" onSubmit={send} noValidate>
          <button type="button" className="amaw-dh" aria-expanded={detailsOpen} onClick={() => setDetailsOpen(!detailsOpen)}>
            <ShieldCheck aria-hidden="true" />
            <span>Your details · Choose a category</span>
            <ChevronUp className={detailsOpen ? "" : "flip"} aria-hidden="true" />
          </button>
          {detailsOpen && (
            <div className="amaw-details">
              <label className="amaw-anon">
                <input type="checkbox" checked={anonymous} disabled={sending} onChange={(e) => { setAnonymous(e.target.checked); }} />
                <span><b>Ask anonymously</b><small>(name and email are not stored)</small></span>
              </label>
              {!anonymous && (
                <div className="amaw-two">
                  <div>
                    <input ref={nameRef} aria-label="Your name" placeholder="Your name" autoComplete="name" maxLength={LIMITS.name} value={name} disabled={sending}
                      aria-invalid={Boolean(errors.name)} aria-describedby="amaw-e-name"
                      onChange={(e) => { setName(e.target.value); setServerErr((p) => ({ ...p, name: undefined })); }} onBlur={() => mark("name")} />
                    {errors.name && <span id="amaw-e-name" role="alert" className="amaw-err">{errors.name}</span>}
                  </div>
                  <div>
                    <input type="email" aria-label="Your email" placeholder="you@company.com" autoComplete="email" maxLength={LIMITS.email} value={email} disabled={sending}
                      aria-invalid={Boolean(errors.email)} aria-describedby="amaw-e-email"
                      onChange={(e) => { setEmail(e.target.value); setServerErr((p) => ({ ...p, email: undefined })); }} onBlur={() => mark("email")} />
                    {errors.email && <span id="amaw-e-email" role="alert" className="amaw-err">{errors.email}</span>}
                  </div>
                </div>
              )}
              <select aria-label="Category" value={category} disabled={sending} aria-invalid={Boolean(errors.category)} aria-describedby="amaw-e-cat"
                onChange={(e) => { setCategory(e.target.value); mark("category"); setServerErr((p) => ({ ...p, category: undefined })); }} onBlur={() => mark("category")}>
                <option value="" disabled>Select a category</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.category && <span id="amaw-e-cat" role="alert" className="amaw-err">{errors.category}</span>}
            </div>
          )}
          <div className="amaw-send">
            <textarea ref={input} aria-label="Your question" rows={2} maxLength={LIMITS.questionMax + 200} value={text} disabled={sending} placeholder="Type your question..."
              aria-invalid={Boolean(errors.question)} aria-describedby="amaw-e-q amaw-count"
              onChange={(e) => { setText(e.target.value); setServerErr((p) => ({ ...p, question: undefined })); }} onBlur={() => text.trim() && mark("question")}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} />
            <button type="submit" aria-label="Send" disabled={sending || !text.trim()}>{sending ? <Loader2 className="amaw-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}</button>
          </div>
          <div className="amaw-meta">
            {errors.question ? <span id="amaw-e-q" role="alert" className="amaw-err">{errors.question}</span> : <span id="amaw-e-q" />}
            <span id="amaw-count" className={text.trim().length > LIMITS.questionMax ? "amaw-over" : ""}>
              {Math.max(0, LIMITS.questionMax - text.trim().length)} characters left · Enter to send
            </span>
          </div>
        </form>
      </section>

      <button type="button" className={`amaw-fab ${open ? "is-hidden" : ""}`} aria-label="Open Ask Me Anything chat" aria-expanded={open} onClick={() => setOpen(true)}>
        <MessageCircleQuestion aria-hidden="true" /> <span>Ask Me</span>
      </button>
    </div>
  );
}

/** Button that opens the chatbot from anywhere on the page. */
export function OpenAmaButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_AMA_EVENT))}>{children}</button>;
}
