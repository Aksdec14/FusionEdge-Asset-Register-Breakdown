import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://fusionedge.io/"; // ← update to your actual domain

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#532aa8",
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  /* ── Core ── */
  title: {
    default: "FusionEdge — Fault to Fix. Every Step Documented.",
    template: "%s | FusionEdge",
  },
  description:
    "FusionEdge is an intelligent Facility Management platform that tracks assets, automates work orders, schedules maintenance, and documents every failure event — end to end.",
  keywords: [
    "facility management software",
    "CMMS",
    "asset management",
    "work order management",
    "maintenance scheduling",
    "inventory management",
    "visitor management",
    "FM platform India",
    "FusionEdge",
  ],
  authors: [{ name: "FusionEdge Systems", url: BASE_URL }],
  creator: "FusionEdge Systems",
  publisher: "FusionEdge Systems",

  /* ── Canonical & alternates ── */
  alternates: {
    canonical: "/",
  },

  /* ── Open Graph ── */
  openGraph: {
    type: "website",
    url: BASE_URL,
    siteName: "FusionEdge",
    title: "FusionEdge — Fault to Fix. Every Step Documented.",
    description:
      "One asset just failed. Do you know the exact time it broke, the cause, the repair time, and whether it has occurred before? FusionEdge records, monitors, and resolves every failure — fully documented.",
    images: [
      {
        url: "/FusionEdge_logo.png", // 1200×630 recommended
        width: 1200,
        height: 630,
        alt: "FusionEdge — Intelligent Facility Management Platform",
      },
    ],
    locale: "en_IN",
  },

  /* ── Twitter / X ── */
  twitter: {
    card: "summary_large_image",
    title: "FusionEdge — Fault to Fix. Every Step Documented.",
    description:
      "Intelligent Facility Management: asset tracking, work orders, maintenance scheduling, and real-time operational visibility — all in one platform.",
    images: ["/FusionEdge_logo.png"],
    creator: "@fusionedge", // ← update if you have a Twitter handle
  },

  /* ── Icons ── */
  icons: {
    icon: [
      { url: "/fe_logo.png" },
      { url: "/fe_logo.png", sizes: "16x16", type: "image/png" },
      { url: "/fe_logo.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/fe_logo.png", sizes: "180x180" }],
    other: [{ rel: "mask-icon", url: "/fe_logo.png", color: "#532aa8" }],
  },

  /* ── Manifest ── */
  manifest: "/fe_logo.png",

  /* ── Robots ── */
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  /* ── Verification (add tokens from Search Console / Bing etc.) ── */
  verification: {
    // google: "your-google-site-verification-token",
    // yandex: "your-yandex-token",
    // bing:   "your-bing-token",
  },

  /* ── Category ── */
  category: "technology",
};

/* ── JSON-LD Structured Data ── */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FusionEdge",
  url: BASE_URL,
  logo: `${BASE_URL}/FusionEdge_logo.png`,
  description:
    "FusionEdge is an intelligent Facility Management platform that automates asset tracking, work orders, maintenance scheduling, and operational reporting.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
    description: "Free demo available",
  },
  publisher: {
    "@type": "Organization",
    name: "FusionEdge Systems",
    url: BASE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${BASE_URL}/FusionEdge_logo.png`,
    },
    sameAs: [
      // "https://www.linkedin.com/company/fusionedge",
      // "https://twitter.com/fusionedge",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}