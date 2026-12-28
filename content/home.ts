import { homeContentSchema, type HomeContent } from "@/lib/validation";
import { profile } from "@/content/profile";

const rawHomeContent: HomeContent = {
  hero: {
    heading: "Websites that make your business look its best.",
    intro:
      "I redesign Shopify stores, automate repetitive work with AI, and build, move and speed up websites for small brands. You get a site that makes it easy for people to buy, and easy for you to run.",
    highlights: [
      "Shopify",
      "AI automation",
      "Vibe coding",
      "WordPress",
      "Migration",
      "Speed optimization",
    ],
    ratingTile: {
      title: "Top Rated on Fiverr",
      detail: `${profile.fiverr.fiveStarCount} five-star of ${profile.fiverr.reviewCount} reviews`,
      ariaLabel: `${profile.fiverr.rating}, Top Rated on Fiverr, ${profile.fiverr.fiveStarCount} five-star of ${profile.fiverr.reviewCount} reviews (opens in a new tab)`,
    },
    photoTile: {
      role: profile.jobTitle,
      tagline: "I turn dated stores into sites that sell",
      badge: "Top Rated on Fiverr",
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
    process: {
      heading: "How we work",
      ctaLabel: "Tell me about your project",
    },
    spotlight: {
      projectSlug: "castaway-sauce",
      heading: "From a basic theme to a treasure map",
      body: "Castaway Sauce Company sells hot sauce that was featured on Man v Food Nation. I rebuilt the look of the Shopify store around that story, with a heat map that takes shoppers from the mildest sauce to the hottest.",
      // Copied word for word from the owner's review.
      quote:
        "What a difference!! The work was done quickly, kept all of my original design elements, and added a few other visual effects, along with streamlining the shopping experience. I HIGHLY recommend Ariful!",
      quoteAuthor: "Owner, Castaway Sauce Company",
      imageAlt:
        "Castaway Sauce Company home page with four hot sauces laid out on a treasure map",
      ctaLabel: "See the full project",
    },
    faq: {
      heading: "Before you get in touch",
      items: [
        {
          question: "Can you refresh my store without starting over?",
          answer:
            "Yes. I can give your current Shopify store a new design and keep your products, prices and orders where they are.",
        },
        {
          question: "What can AI automation do for a small brand?",
          answer:
            "Take over the small jobs that repeat: sorting enquiries, drafting replies and product text, and passing details between your store, forms and email list. You approve what goes out.",
        },
        {
          question: "Which platforms can you move my site from?",
          answer:
            "Wix, Webflow, ClickFunnels and WooCommerce are the usual ones. I move them to Shopify if you mainly sell, or to WordPress if you mainly publish.",
        },
        {
          question: "My WordPress site is slow. Can you fix it?",
          answer:
            "Yes. I test it in PageSpeed Insights, work through what is slowing it down, and send you the results before and after.",
        },
        {
          question: "What should I send you first?",
          answer:
            "A link to your current site if you have one, a few lines about your business, and what you want to change.",
        },
      ],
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
