import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted Plus Jakarta Sans (variable, weights 200–800) so builds never depend on reaching Google Fonts.
const jakarta = localFont({
  src: [
    { path: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2", weight: "200 800", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-wght-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-sans",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Tervixo Webx — Digital product studio",
  description:
    "Tervixo Webx designs and builds web apps, business websites, mobile apps, SaaS and AI automation. A small senior team from Hyderabad, engineering-first.",
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The inline script below adds js/seen/reduced classes before hydration, so the
    // className intentionally differs from the server HTML on this element only.
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <head>
        {/* Hide split headings until JS has wrapped them, to avoid a flash of unanimated text. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('reduced');try{if(sessionStorage.getItem('tw-intro'))document.documentElement.classList.add('seen')}catch(e){}`,
          }}
        />
        <style>{`html.js:not(.reduced) [data-split]{visibility:hidden}`}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
