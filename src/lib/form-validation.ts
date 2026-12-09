import { getCountry } from "./countries";

export type ContactInput = {
  name?: unknown;
  email?: unknown;
  country?: unknown;
  phone?: unknown;
  company?: unknown;
  message?: unknown;
};
export type FieldName = "name" | "email" | "phone" | "company" | "message";
export type FieldErrors = Partial<Record<FieldName, string>>;

export const FIELD_ORDER: FieldName[] = ["name", "email", "phone", "company", "message"];

const clean = (v: unknown) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ") : "");

export function validateName(v: unknown): string {
  const s = clean(v);
  if (!s) return "Please enter your name.";
  if (s.length < 2) return "Your name must be at least 2 characters.";
  if (s.length > 60) return "Your name must be 60 characters or fewer.";
  if (!/^[\p{L}\p{M}][\p{L}\p{M} '.\-]*$/u.test(s)) return "Use letters, spaces, apostrophes, dots and hyphens only.";
  return "";
}

export function validateEmail(v: unknown): string {
  const s = clean(v);
  if (!s) return "Please enter your email address.";
  if (s.length > 200) return "Your email address is too long.";
  if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(s) || /\.\./.test(s)) return "Please enter a valid email address.";
  return "";
}

export function validatePhone(v: unknown, country: unknown): string {
  const raw = typeof v === "string" ? v.trim() : "";
  if (!raw) return "Please enter your phone number.";
  const compact = raw.replace(/\s+/g, "");
  if (!/^\d+$/.test(compact)) return "Use digits only.";
  const c = getCountry(typeof country === "string" ? country : "");
  if (compact.length < c.min || compact.length > c.max) {
    return c.min === c.max
      ? `A phone number for ${c.name} must have ${c.min} digits.`
      : `A phone number for ${c.name} must have ${c.min} to ${c.max} digits.`;
  }
  return "";
}

export function validateCompany(v: unknown): string {
  const s = clean(v);
  if (!s) return "";
  if (s.length < 2) return "Company name must be at least 2 characters.";
  if (s.length > 100) return "Company name must be 100 characters or fewer.";
  if (!/^[\p{L}\p{N}][\p{L}\p{N} &'.,()\-/]*$/u.test(s)) return "Company name has characters we do not accept.";
  return "";
}

export function validateMessage(v: unknown): string {
  const s = typeof v === "string" ? v.trim() : "";
  if (!s) return "Please write a message.";
  if (s.length < 10) return "Please write at least 10 characters.";
  if (s.length > 2000) return "Your message must be 2000 characters or fewer.";
  return "";
}

export function validateField(field: FieldName, input: ContactInput): string {
  switch (field) {
    case "name": return validateName(input.name);
    case "email": return validateEmail(input.email);
    case "phone": return validatePhone(input.phone, input.country);
    case "company": return validateCompany(input.company);
    case "message": return validateMessage(input.message);
  }
}

/** Pure check used by both the form and the API route. */
export function validateContact(input: ContactInput): { ok: boolean; fields: FieldErrors } {
  const fields: FieldErrors = {};
  for (const f of FIELD_ORDER) {
    const e = validateField(f, input);
    if (e) fields[f] = e;
  }
  return { ok: Object.keys(fields).length === 0, fields };
}
