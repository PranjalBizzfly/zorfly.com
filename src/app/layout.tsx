import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Intro } from "@/components/Intro";
import { ScrollToggle } from "@/components/ScrollToggle";
import { DepthFx } from "@/components/DepthFx";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/site";
import { buildMenu, HOME_LINK, navLinkTo } from "@/lib/nav";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap", weight: ["500", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Zorfly: Mistake Finding Assessment Test Software", template: "%s" },
  description:
    "Zorfly is a multi-tenant platform for assessing, training and recruiting talent with mistake finding tests, webcam proctoring, automated scoring and reporting.",
  applicationName: "Zorfly",
  openGraph: { siteName: "Zorfly", type: "website", locale: "en" },
  twitter: { card: "summary" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5faf9" },
    { media: "(prefers-color-scheme: dark)", color: "#071112" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Returning visitors skip the intro; first visit locks scroll until it ends.
const INTRO_INIT = `(function(){try{document.documentElement.classList.add(sessionStorage.getItem("zorfly-intro-seen")?"intro-seen":"intro-lock")}catch(e){}})();`;

// Runs before first paint so the saved (or system) theme is applied without a flash.
const THEME_INIT = `(function(){try{var t=localStorage.getItem("zorfly-theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} h-full`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT + INTRO_INIT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <Intro />
        <ScrollToTop />
        <ScrollToggle />
        <DepthFx />
        <Header groups={buildMenu()} home={HOME_LINK} demo={navLinkTo("company", "Request A Demo")} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
