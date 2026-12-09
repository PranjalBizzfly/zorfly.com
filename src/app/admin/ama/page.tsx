import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminAma, AdminLogin } from "@/components/ama/AdminAma";
import { ADMIN_COOKIE, adminConfigured, verifySession } from "@/lib/ama/security";

export const metadata: Metadata = {
  title: "AMA management | Zorfly",
  robots: { index: false, follow: false, nocache: true },
};
export const dynamic = "force-dynamic";

export default async function AdminAmaPage() {
  const jar = await cookies();
  const admin = verifySession(jar.get(ADMIN_COOKIE)?.value);
  // Unauthenticated visitors get only the sign-in form; no question data is rendered or fetched.
  return admin ? <AdminAma adminId={admin} /> : <AdminLogin configured={adminConfigured()} />;
}
