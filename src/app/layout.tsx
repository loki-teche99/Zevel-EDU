import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "MAHARSHI — School Management Platform",
    template: "%s · MAHARSHI",
  },
  description:
    "MAHARSHI brings admissions, attendance, staff, homework, announcements, examinations, fees and reporting into one school management platform. Book a demo.",
  keywords: [
    "school management software",
    "school management platform",
    "student information system",
    "fee management for schools",
    "attendance management",
    "parent school communication",
    "Indian school software",
  ],
  applicationName: "MAHARSHI",
  authors: [{ name: "MAHARSHI" }],
  category: "Education technology",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: "MAHARSHI — Bringing Every Part of School Management Together.",
    description:
      "A modern school management platform for academic management, operations, communication, fees and reporting.",
    images: [{ url: "/images/hero-students.webp", width: 1672, height: 941, alt: "Two students walking together on a school campus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MAHARSHI — School Management Platform",
    description:
      "Admissions, attendance, staff, homework, fees and reporting — brought together in one platform.",
    images: ["/images/hero-students.webp"],
  },
  robots: process.env.NETLIFY === "true" && process.env.CONTEXT !== "production"
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fbfcff",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE.name,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "School management platform covering academic management, school operations, learning and communication, financial management and reporting.",
  url: SITE.url,
  provider: {
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    ...(SITE.email ? { email: SITE.email } : {}),
    ...(SITE.phone ? { telephone: SITE.phone } : {}),
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
