import { after, NextResponse } from "next/server";
import { validateContact } from "@/lib/form-validation";
import { getCountry } from "@/lib/countries";
import { sendLeadToSalesforge } from "@/lib/salesforge/sender";
import { readTracking } from "@/lib/salesforge/tracking";

// The background send can retry for ~36 s plus up to 10 s per try; give the function room on serverless hosts.
export const maxDuration = 60;

type Body = Record<string, unknown>;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (str(body.hp_field, 200)) {
    // honeypot filled: pretend nothing to avoid teaching bots
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Validate the raw values (not truncated) so over-long input is rejected, not silently cut.
  const { ok, fields } = validateContact(body);
  if (!ok) {
    return NextResponse.json({ error: "Please fix the highlighted fields.", fields }, { status: 422 });
  }

  const country = getCountry(typeof body.country === "string" ? body.country : "");
  const kind = body.kind === "demo" ? "demo" : "contact";
  const submitted = {
    name: str(body.name, 60),
    email: str(body.email, 200),
    phone: `+${country.dial}${str(body.phone, 30).replace(/\s+/g, "")}`,
    company: str(body.company, 100),
    message: str(body.message, 2000),
  };
  const context = readTracking(body.tracking);

  // Answer the visitor first, then send. Retries held in memory are lost on a restart; a lead that
  // cannot be delivered (or has no listener) is saved for Resend on the Salesforge settings page.
  after(() => sendLeadToSalesforge(kind, submitted, context));
  return NextResponse.json({ ok: true });
}
