import { NextResponse } from "next/server";
import { bulk, type BulkAction } from "@/lib/ama/db";
import { adminFromRequest, sameOrigin } from "@/lib/ama/security";
import { STATUSES, type Status } from "@/lib/ama/types";

const headers = { "Cache-Control": "no-store" };
const err = (error: string, status: number) => NextResponse.json({ error }, { status, headers });

export async function POST(req: Request) {
  const admin = adminFromRequest(req);
  if (!admin) return err("Unauthorized.", 401);
  if (!sameOrigin(req)) return err("Invalid request.", 403);
  let b: Record<string, unknown>;
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return err("Invalid request.", 400);
  }
  const ids = Array.isArray(b.ids) ? b.ids.filter((x): x is string => typeof x === "string" && /^[0-9a-f-]{36}$/i.test(x)) : [];
  if (!ids.length || ids.length > 100) return err("Select between 1 and 100 questions.", 400);

  let action: BulkAction;
  if (b.action === "shortlist" || b.action === "unshortlist" || b.action === "delete") action = { action: b.action };
  else if (b.action === "status" && STATUSES.includes(b.status as Status)) action = { action: "status", status: b.status as Status };
  else return err("Unknown action.", 400);

  return NextResponse.json(bulk(ids, action, admin), { headers });
}
