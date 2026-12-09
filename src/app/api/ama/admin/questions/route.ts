import { NextResponse } from "next/server";
import { adminList } from "@/lib/ama/db";
import { adminFromRequest } from "@/lib/ama/security";

const headers = { "Cache-Control": "no-store" };

export async function GET(req: Request) {
  if (!adminFromRequest(req)) return NextResponse.json({ error: "Unauthorized." }, { status: 401, headers });
  const p = new URL(req.url).searchParams;
  const num = (k: string) => {
    const n = Number(p.get(k));
    return Number.isFinite(n) && p.get(k) ? Math.trunc(n) : undefined;
  };
  const data = adminList({
    q: p.get("q") ?? "",
    category: p.get("category") ?? "",
    status: p.get("status") ?? "",
    shortlisted: p.get("shortlisted") === "1",
    sort: p.get("sort") === "asc" ? "asc" : "desc",
    page: num("page"),
    limit: num("limit"),
  });
  return NextResponse.json(data, { headers });
}
