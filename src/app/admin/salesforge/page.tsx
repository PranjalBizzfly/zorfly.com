import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminLogin } from "@/components/ama/AdminAma";
import { AdminSalesforge } from "@/components/salesforge/AdminSalesforge";
import { ADMIN_COOKIE, adminConfigured, verifySession } from "@/lib/ama/security";

export const metadata: Metadata = {
  title: "Salesforge settings | Zorfly",
  robots: { index: false, follow: false, nocache: true },
};
export const dynamic = "force-dynamic";

export default async function AdminSalesforgePage() {
  const jar = await cookies();
  const admin = verifySession(jar.get(ADMIN_COOKIE)?.value);
  return admin ? <AdminSalesforge /> : <AdminLogin configured={adminConfigured()} />;
}
