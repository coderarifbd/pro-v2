import { homeContentSchema, type HomeContent } from "@/lib/validation";
import { profile } from "@/content/profile";

const rawHomeContent: HomeContent = {
  hero: {
    heading: "Websites that make your business look its best.",
    intro:
      "I build WordPress websites, Shopify stores and landing pages for small businesses, coaches, authors and online brands. You get a clean, fast site that is easy to update and built to win clients.",
    highlights: [
      "WordPress & Elementor Pro",
      "Shopify & WooCommerce",
      "ClickFunnels & migrations",
      "Sales funnel expert",
      "Vibe Coding & AI Automation",
    ],
    ratingTile: {
      title: "Top Rated on Fiverr",
      detail: `${profile.fiverr.fiveStarCount} five-star of ${profile.fiverr.reviewCount} reviews`,
      ariaLabel: `See my Fiverr reviews — ${profile.fiverr.rating} rating from ${profile.fiverr.reviewCount} reviews (opens in a new tab)`,
    },
    photoTile: {
      role: "WordPress & Elementor developer",
      meta: `Based in ${profile.location}, working worldwide since ${profile.freelancingSince}.`,
    },
  },
  sections: {
    recentWork: {
      heading: "Recent work",
      ctaLabel: "See all work",
    },
    services: {
      heading: "How I can help",
      ctaLabel: "See all services",
    },
    reviews: {
      heading: "What clients say",
      ctaLabel: `Read all ${profile.fiverr.reviewCount} reviews on Fiverr`,
    },
    posts: {
      heading: "Latest posts",
      ctaLabel: "Read all posts",
    },
  },
};

export const homeContent: HomeContent = homeContentSchema.parse(rawHomeContent);
