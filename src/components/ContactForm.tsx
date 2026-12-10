"use client";

import { useRef, useState } from "react";
import { PhoneField } from "./PhoneField";
import { DEFAULT_COUNTRY } from "@/lib/countries";
import { FIELD_ORDER, validateContact, validateField, type FieldErrors, type FieldName } from "@/lib/form-validation";

type State =
  | { status: "idle" }
  | { status: "sending" }
  | { status: "ok" }
  | { status: "error"; message: string };

type Values = Record<FieldName, string> & { country: string };

const EMPTY: Values = { name: "", email: "", phone: "", company: "", message: "", country: DEFAULT_COUNTRY };

const inputCls =
  "mt-1.5 w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200";

export function ContactForm({ kind }: { kind: "contact" | "demo" }) {
  const [state, setState] = useState<State>({ status: "idle" });
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const refs = useRef<Partial<Record<FieldName, HTMLElement | null>>>({});

  /** Live rule: show an error while typing only when something typed is wrong; empty fields wait for blur or submit. */
  function check(field: FieldName, next: Values, isTouched: boolean) {
    const msg = validateField(field, next);
    const show = msg && (next[field].trim() !== "" || isTouched) ? msg : "";
    setErrors((e) => {
      const copy = { ...e };
      if (show) copy[field] = show;
      else delete copy[field];
      return copy;
    });
  }

  function change(field: FieldName, v: string) {
    const next = { ...values, [field]: v };
    setValues(next);
    check(field, next, Boolean(touched[field]));
    if (field !== "phone" && state.status !== "sending") setState((s) => (s.status === "error" ? { status: "idle" } : s));
  }

  function blur(field: FieldName) {
    setTouched((t) => ({ ...t, [field]: true }));
    check(field, values, true);
  }

  function changeCountry(iso: string) {
    const next = { ...values, country: iso };
    setValues(next);
    if (values.phone.trim() || touched.phone) check("phone", next, Boolean(touched.phone));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const { ok, fields } = validateContact(values);
    setTouched({ name: true, email: true, phone: true, company: true, message: true });
    setErrors(fields);
    if (!ok) {
      const first = FIELD_ORDER.find((f) => fields[f]);
      if (first) refs.current[first]?.focus();
      return;
    }
    const hp = (new FormData(form).get("hp_field") as string) ?? "";
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          hp_field: hp,
          kind,
          tracking: (window as unknown as { salesforgeTracking?: () => unknown }).salesforgeTracking?.(),
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; fields?: FieldErrors };
      if (res.ok) {
        setState({ status: "ok" });
        setValues(EMPTY);
        setErrors({});
        setTouched({});
      } else {
        if (json.fields) {
          setErrors(json.fields);
          const first = FIELD_ORDER.find((f) => json.fields?.[f]);
          if (first) refs.current[first]?.focus();
        }
        setState({ status: "error", message: json.error ?? "Something went wrong. Please try again." });
      }
    } catch {
      setState({ status: "error", message: "Network error. Please try again." });
    }
  }

  const err = (f: FieldName) => errors[f];
  const attrs = (f: FieldName) => ({
    id: `cf-${f}`,
    "aria-invalid": Boolean(err(f)),
    "aria-describedby": err(f) ? `cf-${f}-err` : undefined,
    className: `${inputCls} ${err(f) ? "border-red-500" : "border-black/15"}`,
    onBlur: () => blur(f),
  });
  const msg = (f: FieldName) =>
    err(f) ? (
      <p id={`cf-${f}-err`} className="mt-1 text-xs text-red-600 dark:text-red-400">{err(f)}</p>
    ) : null;
  const label = "text-sm font-medium";

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-black/10 bg-surface p-5 shadow-sm sm:p-8" aria-labelledby="form-h">
      <h2 id="form-h" className="text-xl font-bold">{kind === "demo" ? "Request A Demo" : "Send Us A Message"}</h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>Name</label>
          <input
            {...attrs("name")}
            ref={(el) => { refs.current.name = el; }}
            name="name"
            autoComplete="name"
            maxLength={120}
            value={values.name}
            onChange={(e) => change("name", e.target.value)}
          />
          {msg("name")}
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>Work Email</label>
          <input
            {...attrs("email")}
            ref={(el) => { refs.current.email = el; }}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={250}
            value={values.email}
            onChange={(e) => change("email", e.target.value)}
          />
          {msg("email")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-phone" className={label}>Phone Number</label>
          <div className="mt-1.5">
            <PhoneField
              id="cf-phone"
              country={values.country}
              onCountryChange={changeCountry}
              value={values.phone}
              onValueChange={(v) => change("phone", v)}
              onBlur={() => blur("phone")}
              invalid={Boolean(err("phone"))}
              describedBy={err("phone") ? "cf-phone-err" : undefined}
              inputRef={(el) => { refs.current.phone = el; }}
            />
          </div>
          {msg("phone")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-company" className={label}>Company (Optional)</label>
          <input
            {...attrs("company")}
            ref={(el) => { refs.current.company = el; }}
            name="company"
            autoComplete="organization"
            maxLength={160}
            value={values.company}
            onChange={(e) => change("company", e.target.value)}
          />
          {msg("company")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className={label}>
            {kind === "demo" ? "What Would You Like To Assess, Train Or Recruit For?" : "How Can We Help?"}
          </label>
          <textarea
            {...attrs("message")}
            ref={(el) => { refs.current.message = el; }}
            name="message"
            rows={5}
            maxLength={2500}
            value={values.message}
            onChange={(e) => change("message", e.target.value)}
          />
          {msg("message")}
        </div>
        {/* honeypot */}
        <input name="hp_field" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </div>
      <button
        type="submit"
        disabled={state.status === "sending"}
        className="mt-6 w-full rounded-lg bg-brand-700 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-60 sm:w-auto"
      >
        {state.status === "sending" ? "Sending..." : "Send Message"}
      </button>
      <div role="status" aria-live="polite" className="mt-4 text-sm">
        {state.status === "ok" && <p className="text-link">Thanks. Your message was delivered to the Zorfly team.</p>}
        {state.status === "error" && <p className="text-red-600 dark:text-red-400">{state.message}</p>}
      </div>
    </form>
  );
}
