import type { Metadata } from "next";
import { profile } from "@/content/profile";
import type { Post } from "@/lib/content";
import type { Service } from "@/lib/validation";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || profile.links.website;

export function absoluteUrl(pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}

/** Title, description, canonical URL and matching share cards for one page. */
export function pageMetadata(
  title: string,
  description: string,
  path: string
): Metadata {
  const url = absoluteUrl(path);
  const images = [
    { url: absoluteUrl("/opengraph-image"), width: 1200, height: 630 },
  ];
  const shareTitle = `${title} | ${profile.name}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: profile.name,
      url,
      title: shareTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images,
    },
  };
}

export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.handle,
    url: SITE_URL,
    image: absoluteUrl(profile.photo),
    jobTitle: profile.jobTitle,
    sameAs: [
      profile.links.fiverr,
      profile.links.linkedin,
      profile.links.instagram,
      profile.links.facebook,
    ],
    knowsLanguage: profile.languages,
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: profile.name,
    url: SITE_URL,
    description: profile.copy.siteDescription,
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildServiceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: {
      "@type": "Person",
      name: profile.name,
      url: SITE_URL,
    },
    areaServed: "Worldwide",
  };
}

export function buildBlogPostingJsonLd(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    url: absoluteUrl(`/blog/${post.slug}`),
    author: {
      "@type": "Person",
      name: profile.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: profile.name,
      url: SITE_URL,
    },
  };
}
