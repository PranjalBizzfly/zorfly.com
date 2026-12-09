import type { Metadata } from "next";
import "./zorfly.css";
import { ZorflyPage } from "@/components/zorfly/ZorflyPage";

export const metadata: Metadata = {
  title: "Zorfly Platform Tour: Mistake Finding Assessments",
  description: "Take a tour of Zorfly: mistake finding tests, webcam proctoring, automated scoring, learning, recruitment and reporting in isolated company workspaces.",
  alternates: { canonical: "/zorfly" },
};

export default function Page() {
  return <ZorflyPage />;
}
