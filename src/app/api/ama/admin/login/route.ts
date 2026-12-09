import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE, SESSION_MAX_AGE, adminConfigured, checkPassword, clientIp, createSession, rateLimit, sameOrigin,
} from "@/lib/ama/security";

const headers = { "Cache-Control": "no-store" };

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Invalid request." }, { status: 403, headers });
  if (!adminConfigured()) {
    return NextResponse.json(
      { error: "Admin sign-in is not configured. Set AMA_ADMIN_PASSWORD (12+ characters) on the server." },
      { status: 503, headers },
    );
  }
  const wait = rateLimit(`ama:login:${clientIp(req)}`, 5, 15 * 60_000);
  if (wait) {
    return NextResponse.json(
      { error: "Too many attempts. Please wait before trying again." },
      { status: 429, headers: { ...headers, "Retry-After": String(wait) } },
    );
  }
  let password = "";
  try {
    const b = (await req.json()) as { password?: unknown };
    if (typeof b.password === "string") password = b.password.slice(0, 200);
  } catch {
    /* fall through to invalid */
  }
  if (!checkPassword(password)) return NextResponse.json({ error: "Incorrect password." }, { status: 401, headers });

  const res = NextResponse.json({ ok: true }, { headers });
  res.cookies.set(ADMIN_COOKIE, createSession(), {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: SESSION_MAX_AGE,
  });
  return res;
}

export async function DELETE(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Invalid request." }, { status: 403, headers });
  const res = NextResponse.json({ ok: true }, { headers });
  res.cookies.set(ADMIN_COOKIE, "", { httpOnly: true, sameSite: "strict", path: "/", maxAge: 0 });
  return res;
}
