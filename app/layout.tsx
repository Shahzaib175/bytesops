import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { company } from "@/data/company";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "ByteOps | AWS, DevOps & DevSecOps Consulting",
    template: "%s | ByteOps",
  },
  description: siteConfig.description,
  applicationName: "ByteOps",
  authors: [{ name: company.founder.name, url: company.founder.linkedin }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "ByteOps",
    url: "/",
    title: "ByteOps | AWS, DevOps & DevSecOps Consulting",
    description: siteConfig.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "ByteOps | AWS, DevOps & DevSecOps Consulting",
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#020617",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteConfig.url}/#organization`,
  name: "ByteOps",
  url: siteConfig.url,
  logo: `${siteConfig.url}/images/logo.png`,
  image: `${siteConfig.url}/opengraph-image`,
  description: siteConfig.description,
  slogan: siteConfig.tagline,
  telephone: siteConfig.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  areaServed: ["Worldwide", "Pakistan", "United States", "United Kingdom", "Europe", "Middle East"],
  knowsAbout: [
    "Amazon Web Services",
    "DevOps",
    "DevSecOps",
    "Terraform",
    "Kubernetes",
    "CI/CD",
    "AWS cost optimization",
  ],
  founder: {
    "@type": "Person",
    name: company.founder.name,
    jobTitle: company.founder.role,
    sameAs: [company.founder.linkedin, company.founder.github],
  },
  sameAs: [siteConfig.linkedin, siteConfig.github],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={organizationJsonLd} />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
