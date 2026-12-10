/**
 * Every lead form that is sent to Salesforge. One entry per form; adding a form = adding one entry.
 *
 * Not sent:
 *  - ama-question (Ask Me Anything): kept out of Salesforge on purpose; questions stay in the AMA database.
 * Third-party embeds: none on this site.
 */
export type LeadField =
  | "name" | "first_name" | "last_name" | "phone" | "email" | "city" | "state" | "pincode" | "language" | "notes";

export type ProductRule =
  | { fixed: string }
  | { field: string; options: string[] }
  | { fromPage: true };

export type FormEntry = {
  name: string;
  /** Our lead key -> the form's own field name. */
  fields: Partial<Record<LeadField, string>>;
  /** Form fields (not lead keys) the team should see. Only these are ever passed through. */
  extras?: string[];
  product?: ProductRule;
  /** Upper-case route name for a separate Salesforge listener; omitted = default listener. */
  route?: string;
};

export const SALESFORGE_FORMS: Record<string, FormEntry> = {
  contact: {
    name: "Contact",
    fields: { name: "name", phone: "phone", email: "email", notes: "message" },
    extras: ["company"],
  },
  demo: {
    name: "Request A Demo",
    fields: { name: "name", phone: "phone", email: "email", notes: "message" },
    extras: ["company"],
    product: { fixed: "Request A Demo" },
  },
};

/** Routes (separate listeners) used by the forms list, upper-case. */
export const SALESFORGE_ROUTES: string[] = [
  ...new Set(Object.values(SALESFORGE_FORMS).map((f) => f.route?.toUpperCase()).filter((r): r is string => !!r)),
];
