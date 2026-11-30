import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";

import { PROSPECT_KEYS } from "@/lib/prospect";

import "./globals.css";

// One family for everything: the width axis gives headlines their condensed cut (see `headline`).
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const title = "Sample Home Contractor Website";
const description =
  "A sample website for a US home contractor, in English and Spanish: a before-and-after slider, services and an estimate form. A demo by Sarmad Rehan.";

// No `title` here: SiteProvider renders <title> so it can show the prospect's name.
export const metadata: Metadata = {
  description,
  // Sample site sent to prospects one by one: keep it out of search results.
  robots: { index: false, follow: false },
  openGraph: { title, description, type: "website", locale: "en_US" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

// Runs before first paint. A static string built from constants (no URL text is ever inserted):
// when the link carries settings, hide the page until SiteProvider has applied them, with a
// 2.5s fallback so a script failure can't leave the page blank.
const pendingScript = `(function(){try{if(/[?&](${PROSPECT_KEYS.join("|")})=/.test(location.search)){var r=document.documentElement;r.classList.add("p-pending");setTimeout(function(){r.classList.remove("p-pending")},2500)}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: pendingScript }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
