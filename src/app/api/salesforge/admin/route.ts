import { NextResponse } from "next/server";
import { adminFromRequest, sameOrigin } from "@/lib/ama/security";
import { handleAdminAction } from "@/lib/salesforge/admin";
import { defaultStore } from "@/lib/salesforge/store";
import { SITE_NAME } from "@/lib/site";

const headers = { "Cache-Control": "no-store" };
export const maxDuration = 30;

/** Admin only. The role is checked on every request; same-origin + a SameSite=Strict cookie stand in for CSRF tokens. */
async function run(req: Request, action: string, body: Record<string, unknown>) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Invalid request." }, { status: 403, headers });
  const reply = await handleAdminAction(action, body, {
    admin: adminFromRequest(req),
    store: defaultStore(),
    siteName: SITE_NAME,
  });
  return NextResponse.json(reply.json, { status: reply.status, headers });
}

export async function GET(req: Request) {
  return run(req, "get", {});
}

export async function POST(req: Request) {
  let body: Record<string, unknown> = {};
  try {
    const parsed = await req.json();
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) body = parsed;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400, headers });
  }
  const { action, ...rest } = body;
  return run(req, typeof action === "string" ? action : "", rest);
}
