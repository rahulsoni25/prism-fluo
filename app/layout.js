import "./globals.css";
import { Calistoga, Inter, JetBrains_Mono } from "next/font/google";
import DbStatusBanner from "@/components/DbStatusBanner";
import { SHARE_IMAGE, SITE_URL } from "@/lib/landing";

const display = Calistoga({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

/**
 * Root metadata — drives both the <title>/description fallback for every
 * route AND the Open Graph + Twitter card preview when someone shares the
 * URL on WhatsApp, LinkedIn, Slack, X, etc. The marketing landing page
 * (app/page.js) inherits these defaults; individual routes can override
 * via their own `export const metadata`.
 *
 * Positioning string is the locked PRISM Council hook so every share looks
 * sales-ready out of the box.
 */
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PRISM — Every market signal. One stronger pitch.",
    template: "%s · PRISM",
  },
  description:
    "Strategists bring together search, social, marketplace sales, trend signals, consumer surveys and category data, and turn them into the insight your brief needs. AI makes it client-ready and seven checking agents test every number.",
  authors: [{ name: 'Fluo Digital' }],
  creator: 'Fluo Digital',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'PRISM',
    title: 'PRISM — Every market signal. One stronger pitch.',
    description:
      'Human-led insight for agencies, brands and media owners. Every insight answers the brief, and every number is checked.',
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PRISM — Every market signal. One stronger pitch.',
    description: 'Human-led insight for agencies, brands and media owners. Every number checked.',
    images: [SHARE_IMAGE],
  },
  robots: { index: true, follow: true },
  // Ownership codes for Google Search Console and Bing Webmaster Tools.
  // Both are public values; the tags are left out while the settings are empty.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <DbStatusBanner />
        {children}
      </body>
    </html>
  );
}
