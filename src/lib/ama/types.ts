// Shared (client + server) AMA constants, types and validation. No server-only imports here.

export const CATEGORIES = [
  "Personal Experiences",
  "Professional Journey",
  "Business & Entrepreneurship",
  "Knowledge & Expertise",
  "Career & Growth",
  "General Questions",
  "Other",
] as const;
export type Category = (typeof CATEGORIES)[number];

export const STATUSES = ["pending", "shortlisted", "approved", "answered", "published", "rejected", "archived"] as const;
export type Status = (typeof STATUSES)[number];

export const STATUS_LABEL: Record<Status, string> = {
  pending: "Pending Review",
  shortlisted: "Shortlisted",
  approved: "Approved",
  answered: "Answered",
  published: "Published",
  rejected: "Rejected",
  archived: "Archived",
};

export const LIMITS = { questionMin: 10, questionMax: 1000, name: 60, email: 200, answer: 5000 } as const;

/** Safe to show on the public site. Never contains submitter identity beyond an approved display name. */
export type PublicQA = {
  id: string;
  question: string;
  answer: string;
  category: Category;
  publishedAt: string;
  author: string; // "Anonymous" unless the visitor gave a name and the admin approved showing it
};

export type AdminQuestion = {
  id: string;
  question: string;
  name: string | null;
  email: string | null;
  isAnonymous: boolean;
  showName: boolean;
  category: Category;
  answer: string;
  status: Status;
  shortlisted: boolean;
  published: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  adminId: string | null;
};

export type SubmitFields = "question" | "name" | "email" | "category";
export type SubmitErrors = Partial<Record<SubmitFields, string>>;

/** Remove control/bidi characters and complete HTML tags. Output is plain text; React escapes it on render. */
export function cleanText(v: unknown, multiline = false): string {
  if (typeof v !== "string") return "";
  let s = v
    .normalize("NFC")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁦-⁩]/g, "");
  s = s.replace(/<\/?[a-zA-Z!][^>]*>/g, "");
  s = multiline ? s.replace(/\r\n?/g, "\n").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n") : s.replace(/\s+/g, " ");
  return s.trim();
}

export function validateSubmission(input: Record<string, unknown>): { errors: SubmitErrors; ok: boolean } {
  const errors: SubmitErrors = {};
  const q = cleanText(input.question, true);
  if (typeof input.question !== "string" || !q) errors.question = "Please write your question.";
  else if (q.length < LIMITS.questionMin) errors.question = `Your question must be at least ${LIMITS.questionMin} characters.`;
  else if (q.length > LIMITS.questionMax) errors.question = `Your question must be ${LIMITS.questionMax} characters or fewer.`;
  else if ((q.match(/\p{L}/gu) ?? []).length < 5 || /^(.)\1+$/u.test(q.replace(/\s/g, "")))
    errors.question = "Please write your question in words, so we can understand it.";
  else if ((q.match(/https?:\/\/|www\./gi) ?? []).length > 1) errors.question = "Please include at most one link in your question.";

  if (!CATEGORIES.includes(input.category as Category)) errors.category = "Please choose a category for your question.";

  if (input.anonymous !== true) {
    const name = cleanText(input.name);
    if (name && (name.length > LIMITS.name || !/^[\p{L}\p{M}][\p{L}\p{M} '.\-]*$/u.test(name)))
      errors.name = `Use up to ${LIMITS.name} letters, spaces, apostrophes, dots and hyphens.`;
    const email = cleanText(input.email);
    if (email && (email.length > LIMITS.email || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(email) || /\.\./.test(email)))
      errors.email = "Please enter a valid email address.";
  }
  return { errors, ok: Object.keys(errors).length === 0 };
}
