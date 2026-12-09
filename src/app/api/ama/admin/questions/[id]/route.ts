import { NextResponse } from "next/server";
import { AmaError, adminGet, applyAction, deleteQuestion, type Action } from "@/lib/ama/db";
import { adminFromRequest, sameOrigin } from "@/lib/ama/security";
import { CATEGORIES, STATUSES, type Category, type Status } from "@/lib/ama/types";

const headers = { "Cache-Control": "no-store" };
const err = (error: string, status: number) => NextResponse.json({ error }, { status, headers });
const validId = (id: string) => /^[0-9a-f-]{36}$/i.test(id);

export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!adminFromRequest(req)) return err("Unauthorized.", 401);
  const { id } = await ctx.params;
  const q = validId(id) ? adminGet(id) : null;
  return q ? NextResponse.json({ item: q }, { headers }) : err("Question not found.", 404);
}

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const admin = adminFromRequest(req);
  if (!admin) return err("Unauthorized.", 401);
  if (!sameOrigin(req)) return err("Invalid request.", 403);
  const { id } = await ctx.params;
  if (!validId(id)) return err("Question not found.", 404);

  let b: Record<string, unknown>;
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return err("Invalid request.", 400);
  }

  let action: Action;
  switch (b.action) {
    case "status":
      if (!STATUSES.includes(b.status as Status)) return err("Unknown status.", 400);
      action = { action: "status", status: b.status as Status };
      break;
    case "shortlist": case "unshortlist": case "publish": case "unpublish":
      action = { action: b.action };
      break;
    case "save_answer":
      if (typeof b.answer !== "string") return err("Answer must be text.", 400);
      action = { action: "save_answer", answer: b.answer, markAnswered: b.markAnswered === true };
      break;
    case "set_category":
      if (!CATEGORIES.includes(b.category as Category)) return err("Unknown category.", 400);
      action = { action: "set_category", category: b.category as Category };
      break;
    case "show_name":
      action = { action: "show_name", value: b.value === true };
      break;
    default:
      return err("Unknown action.", 400);
  }

  try {
    return NextResponse.json({ item: applyAction(id, action, admin) }, { headers });
  } catch (e) {
    if (e instanceof AmaError) return err(e.message, e.code);
    console.error("AMA update failed", e);
    return err("Something went wrong.", 500);
  }
}

export async function DELETE(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!adminFromRequest(req)) return err("Unauthorized.", 401);
  if (!sameOrigin(req)) return err("Invalid request.", 403);
  const { id } = await ctx.params;
  return validId(id) && deleteQuestion(id) ? NextResponse.json({ ok: true }, { headers }) : err("Question not found.", 404);
}
