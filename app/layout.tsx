import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { profile } from "@/content/profile";
import { hideEmptyBlog } from "@/lib/content";
import { absoluteUrl, SITE_URL } from "@/lib/seo";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: profile.copy.siteTitle,
    template: `%s | ${profile.name}`,
  },
  description: profile.copy.siteDescription,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": absoluteUrl("/rss.xml"),
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: profile.name,
    title: profile.copy.siteTitle,
    description: profile.copy.siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: profile.copy.siteTitle,
    description: profile.copy.siteDescription,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={instrumentSans.variable}>
      <body className="bg-page text-ink font-sans antialiased">
        <a href="#main-content" className="skip-link">
          {profile.copy.skipToContent}
        </a>

        <div className="mx-auto max-w-[1440px] px-[20px] pt-[20px]">
          <Header navigation={hideEmptyBlog(profile.navigation)} />
          <main id="main-content" className="mt-[20px]">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
