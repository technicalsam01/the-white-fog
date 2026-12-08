import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Instrument_Serif, Manrope } from "next/font/google";
import { business, copy, launch } from "@/config/business";
import "./globals.css";

const display = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  // Next.js ships no size metrics for this family, so it can't build an
  // auto-adjusted fallback; use a narrow system face instead.
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "sans-serif"],
});
const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});
const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(launch.siteUrl),
  title: {
    default: `${business.name} — Hookahs & accessories, ${business.city}`,
    template: `%s — ${business.name}`,
  },
  description: copy.description,
  // Not indexed until the client verifies all business details (see config/business.ts).
  robots: launch.indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    title: business.name,
    description: copy.description,
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#080708",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${display.variable} ${serif.variable} ${sans.variable}`}>
      <body>
        <noscript>
          <style>{`[data-loader]{display:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
