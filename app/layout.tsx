import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

// Absolute base URL for link previews (WhatsApp, Facebook, LinkedIn…) and
// canonical links. Share-preview bots can't reach "localhost", so on Vercel we
// fall back to the deployment's own domain automatically.
//   1. NEXT_PUBLIC_SITE_URL — set this when you add a custom domain
//   2. VERCEL_PROJECT_PRODUCTION_URL — Vercel's production domain (auto)
//   3. VERCEL_URL — the current deployment's URL, e.g. previews (auto)
//   4. localhost for local development
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

const description =
  "Iqra, PharmD, is a licensed pharmacist offering patient-centred pharmacy care — prescriptions, medication reviews, immunizations and consultations — alongside marketing services for healthcare and small-business brands.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Iqra, PharmD | Pharmacist & Healthcare Marketing Consultant",
    template: "%s | Iqra, PharmD",
  },
  description,
  applicationName: "Iqra, PharmD",
  authors: [{ name: "Iqra, PharmD" }],
  creator: "Iqra, PharmD",
  keywords: [
    "Iqra pharmacist",
    "PharmD",
    "pharmacy services",
    "medication therapy management",
    "immunizations",
    "prescription refills",
    "healthcare marketing",
    "pharmacy marketing",
    "small business marketing",
    "brand strategy",
  ],
  category: "health",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Iqra, PharmD",
    title: "Iqra, PharmD | Pharmacist & Healthcare Marketing Consultant",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Iqra, PharmD | Pharmacist & Healthcare Marketing Consultant",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#1F4B43",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${fraunces.variable} ${manrope.variable} antialiased bg-cream text-ink`}
      >
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
