"use client";

import { useRef, useState } from "react";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { CATEGORIES, LIMITS, validateSubmission, type SubmitErrors } from "@/lib/ama/types";

type State =
  | { status: "idle" }
  | { status: "sending" }
  | { status: "ok" }
  | { status: "error"; message: string };

const input =
  "mt-1.5 w-full rounded-lg border border-black/15 bg-surface px-3.5 py-3 text-base outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-red-600 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-200 dark:aria-[invalid=true]:ring-red-500/30 sm:text-sm";

function Err({ id, msg }: { id: string; msg?: string }) {
  return msg ? <span id={id} role="alert" className="mt-1 block text-xs font-medium text-red-700 dark:text-red-300">⚠ {msg}</span> : null;
}

export function AskForm() {
  const [state, setState] = useState<State>({ status: "idle" });
  const [errors, setErrors] = useState<SubmitErrors>({});
  const [anonymous, setAnonymous] = useState(false);
  const [len, setLen] = useState(0);
  const busy = useRef(false); // synchronous guard: state updates are async, double clicks are not
  const formRef = useRef<HTMLFormElement>(null);

  /** Checks one field as the person leaves it (and while they fix it), using the same rules the server applies. */
  function checkField(field: keyof SubmitErrors, anon = anonymous) {
    const form = formRef.current;
    if (!form) return;
    const fd = new FormData(form);
    const res = validateSubmission({
      question: String(fd.get("question") ?? ""),
      category: String(fd.get("category") ?? ""),
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      anonymous: anon,
    });
    setErrors((prev) => ({ ...prev, [field]: res.errors[field] }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      question: String(fd.get("question") ?? ""),
      category: String(fd.get("category") ?? ""),
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      anonymous,
      website: String(fd.get("website") ?? ""),
    };
    const local = validateSubmission(payload);
    setErrors(local.errors);
    if (!local.ok) {
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      setState({ status: "idle" });
      return;
    }
    busy.current = true;
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/ama/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; fields?: SubmitErrors };
      if (res.ok) {
        form.reset();
        setAnonymous(false);
        setLen(0);
        setState({ status: "ok" });
      } else {
        if (json.fields) setErrors(json.fields);
        setState({ status: "error", message: json.error ?? "Something went wrong. Please try again." });
      }
    } catch {
      setState({ status: "error", message: "Network error. Please check your connection and try again." });
    } finally {
      busy.current = false;
    }
  }

  const sending = state.status === "sending";
  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="ask-h" className="rounded-3xl border border-black/10 bg-surface p-5 shadow-card sm:p-8">
      <h2 id="ask-h" className="text-xl font-bold">Submit your question</h2>
      <p className="mt-1 text-sm text-fg/65">Fields marked * are required. Everything else is optional.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Your name
          <input name="name" autoComplete="name" maxLength={LIMITS.name} disabled={anonymous || sending} placeholder={anonymous ? "Hidden: you are anonymous" : "Optional"}
            className={input} aria-invalid={Boolean(errors.name)} aria-describedby="e-name" onBlur={() => checkField("name")} onChange={() => { if (errors.name) checkField("name"); }} />
          <Err id="e-name" msg={errors.name} />
        </label>
        <label className="text-sm font-medium">
          Email address
          <input name="email" type="email" autoComplete="email" maxLength={LIMITS.email} disabled={anonymous || sending} placeholder={anonymous ? "Hidden: you are anonymous" : "Optional, only for follow-up"}
            className={input} aria-invalid={Boolean(errors.email)} aria-describedby="e-email" onBlur={() => checkField("email")} onChange={() => { if (errors.email) checkField("email"); }} />
          <Err id="e-email" msg={errors.email} />
        </label>

        <label className="text-sm font-medium sm:col-span-2">
          Category *
          <select name="category" defaultValue="" disabled={sending} required className={input} aria-invalid={Boolean(errors.category)} aria-describedby="e-cat" onBlur={() => checkField("category")} onChange={() => checkField("category")}>
            <option value="" disabled>Choose a category…</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <Err id="e-cat" msg={errors.category} />
        </label>

        <label className="text-sm font-medium sm:col-span-2">
          Your question *
          <textarea name="question" rows={6} required disabled={sending} maxLength={LIMITS.questionMax + 200}
            onChange={(e) => { setLen(e.target.value.trim().length); if (errors.question) checkField("question"); }}
            onBlur={() => checkField("question")}
            placeholder="What would you like to ask?" className={`${input} resize-y`} aria-invalid={Boolean(errors.question)} aria-describedby="e-q c-q" />
          <span className="mt-1 flex items-start justify-between gap-3">
            <Err id="e-q" msg={errors.question} />
            <span id="c-q" className={`ml-auto shrink-0 text-xs tabular-nums ${len > LIMITS.questionMax ? "text-red-600 dark:text-red-400" : "text-fg/70"}`}>
              {len} / {LIMITS.questionMax}
            </span>
          </span>
        </label>

        <div className="rounded-2xl bg-tint p-4 ring-1 ring-tint2 sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm font-medium">
            <input type="checkbox" checked={anonymous} disabled={sending} onChange={(e) => { setAnonymous(e.target.checked); if (e.target.checked) setErrors((p) => ({ ...p, name: undefined, email: undefined })); }}
              className="mt-0.5 h-5 w-5 shrink-0 accent-brand-700" aria-describedby="anon-help" />
            <span>
              Submit anonymously
              <span id="anon-help" className="mt-1 block text-xs font-normal leading-relaxed text-fg/70">
                Your name and email are not collected or stored, and nothing identifying you is ever shown publicly. The
                question appears as “Anonymous”. Because no email is kept, we cannot follow up with you.
              </span>
            </span>
          </label>
        </div>

        {/* Honeypot: hidden from people, tempting to bots */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </div>

      <button type="submit" disabled={sending} aria-disabled={sending}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:opacity-70 sm:w-auto">
        {sending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {sending ? "Submitting…" : "Submit question"}
      </button>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-fg/70">
        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Questions are reviewed before anything is published.
      </p>

      {Object.values(errors).some(Boolean) && state.status !== "ok" && (
        <div role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-800 ring-1 ring-red-200 dark:bg-red-950/40 dark:text-red-200 dark:ring-red-500/30">
          <p className="font-semibold">Please fix the following before submitting:</p>
          <ul className="mt-1 list-disc pl-5">
            {Object.values(errors).filter(Boolean).map((m) => <li key={m}>{m}</li>)}
          </ul>
        </div>
      )}
      <div role="status" aria-live="polite" className="mt-4 text-sm">
        {state.status === "ok" && (
          <p className="flex items-start gap-2 rounded-xl bg-tint p-4 text-link ring-1 ring-tint2">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Thank you for your question! Your question has been submitted successfully. It will be reviewed before being published.</span>
          </p>
        )}
        {state.status === "error" && <p className="rounded-xl bg-red-50 p-4 text-red-700 dark:bg-red-950/40 dark:text-red-300">{state.message}</p>}
      </div>
    </form>
  );
}
