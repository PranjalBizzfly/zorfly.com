import { NextResponse } from "next/server";
import { validateContact } from "@/lib/form-validation";
import { getCountry } from "@/lib/countries";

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
  const payload = {
    kind: body.kind === "demo" ? "demo" : "contact",
    name: str(body.name, 60),
    email: str(body.email, 200),
    country: country.iso,
    phone: `+${country.dial}${str(body.phone, 30).replace(/\s+/g, "")}`,
    company: str(body.company, 100),
    message: str(body.message, 2000),
    source: "zorfly.com",
  };

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    // No destination configured: do not pretend the message was received.
    return NextResponse.json(
      { error: "The contact form is not connected to a destination yet. Please try again later." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(String(res.status));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "We could not deliver your message. Please try again." }, { status: 502 });
  }
}
