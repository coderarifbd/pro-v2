import { z } from "zod";
import { profile } from "@/content/profile";

const pagesContentSchema = z.object({
  portfolio: z.object({
    heading: z.string().min(1),
    intro: z.string().min(1),
    allFilterLabel: z.string().min(1),
    nextProjectLabel: z.string().min(1),
  }),
  services: z.object({
    heading: z.string().min(1),
    intro: z.string().min(1),
    processHeading: z.string().min(1),
    processSteps: z.array(
      z.object({
        title: z.string().min(1),
        description: z.string().min(1),
      })
    ),
    faqHeading: z.string().min(1),
    faqs: z.array(
      z.object({
        question: z.string().min(1),
        answer: z.string().min(1),
      })
    ),
  }),
  reviews: z.object({
    heading: z.string().min(1),
    intro: z.string().min(1),
    fiverrCta: z.string().min(1),
  }),
  about: z.object({
    heading: z.string().min(1),
    story: z.array(z.string().min(1)).min(1),
    experienceHeading: z.string().min(1),
    skillsHeading: z.string().min(1),
    educationHeading: z.string().min(1),
    certificatesHeading: z.string().min(1),
    languagesHeading: z.string().min(1),
  }),
});

export type PagesContent = z.infer<typeof pagesContentSchema>;

const rawPagesContent: PagesContent = {
  portfolio: {
    heading: "Selected work",
    intro:
      "Real websites, online stores and landing pages built for small businesses, speakers, real estate teams and eCommerce brands.",
    allFilterLabel: "All",
    nextProjectLabel: "Next project",
  },
  services: {
    heading: "Websites, stores and fixes built to last.",
    intro:
      "I work with small businesses, coaches, authors, speakers, real estate agents, SaaS and eCommerce brands worldwide. Pick the service that fits where your website is today.",
    processHeading: "How we work together",
    processSteps: [
      {
        title: "Share what you need",
        description:
          "Tell me about your business, your current site (if you have one) and what you want visitors to do.",
      },
      {
        title: "Plan the pages and tools",
        description:
          "We agree on the layout, platform and features before any building starts.",
      },
      {
        title: "Build and test across devices",
        description:
          "I build your site cleanly and test every page across desktop, tablet, mobile and major browsers.",
      },
      {
        title: "Launch and handover",
        description:
          "Your site goes live with backups, speed checks and an easy setup so you can edit content yourself.",
      },
    ],
    faqHeading: "Common questions",
    // TODO: Add FAQs about typical delivery time, number of revisions, and payment milestones once confirmed.
    faqs: [
      {
        question: "What platforms do you work with?",
        answer:
          "I build websites with WordPress and Elementor Pro, set up and customize WooCommerce stores, refresh Shopify stores, build ClickFunnels funnels and work with Webflow.",
      },
      {
        question: "Do you build websites on Wix?",
        answer:
          "No. I move existing websites away from Wix and rebuild them cleanly in WordPress so you own your site and can grow without limits.",
      },
      {
        question: "Can you work from a Figma or PSD design?",
        answer:
          "Yes. If you already have a Figma or PSD design, I convert it into a responsive WordPress and Elementor website.",
      },
      {
        question: "Can you help with a small bug or slow WordPress site?",
        answer:
          "Yes. I fix WordPress, PHP, CSS and WooCommerce bugs, remove malware, set up backups and improve speed and Core Web Vitals.",
      },
      {
        question: "Where are you based and which languages do you speak?",
        answer: `I am based in ${profile.location} and work with clients worldwide. I speak ${profile.languages.join(", ")}.`,
      },
    ],
  },
  reviews: {
    heading: "What clients say",
    intro: `Every review below is copied word for word from Fiverr, where I hold a ${profile.fiverr.rating} rating across ${profile.fiverr.reviewCount} reviews.`,
    fiverrCta: `Read all ${profile.fiverr.reviewCount} reviews on Fiverr`,
  },
  about: {
    heading: "Hi, I'm Ariful Islam.",
    story: [
      `I am a WordPress developer and Elementor expert based in ${profile.location}, working with clients worldwide since ${profile.freelancingSince}.`,
      `Over the years on Fiverr, I have become a ${profile.fiverr.level} with a ${profile.fiverr.rating} rating from ${profile.fiverr.reviewCount} reviews (${profile.fiverr.fiveStarCount} of them five-star).`,
      "I work directly with small businesses, coaches, authors, speakers, real estate agents, SaaS teams and eCommerce brands. When you hire me, you talk to the person building your site.",
    ],
    experienceHeading: "Experience",
    skillsHeading: "Skills by area",
    educationHeading: "Education",
    certificatesHeading: "Certificates",
    languagesHeading: "Languages",
  },
};

export const pagesContent: PagesContent =
  pagesContentSchema.parse(rawPagesContent);
