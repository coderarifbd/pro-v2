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
    /** Moving screenshots beside the heading. `position` picks the part of a tall screenshot, 0 (top) to 100 (bottom). */
    film: z.object({
      label: z.string().min(1),
      frames: z.array(
        z.object({
          projectSlug: z.string().min(1),
          image: z.enum(["cover", "full"]),
          position: z.number().min(0).max(100),
        })
      ),
    }),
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
    photoTile: z.object({
      location: z.string().min(1),
      ratingTitle: z.string().min(1),
      reviews: z.string().min(1),
      checked: z.string().min(1),
    }),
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
      "Websites, landing pages and a store refresh for a sauce brand, a psychologist, a crypto project, a real estate group and a credit service.",
    allFilterLabel: "All",
    nextProjectLabel: "Next project",
  },
  services: {
    heading: "Better stores, faster sites, less manual work.",
    intro:
      "Shopify, AI automation, vibe coding, WordPress, migration and speed. Pick the one that matches what is holding your business back.",
    film: {
      label: "Screenshots of websites and stores I have built",
      frames: [
        { projectSlug: "castaway-sauce", image: "cover", position: 0 },
        { projectSlug: "dr-todd-talks", image: "cover", position: 0 },
        { projectSlug: "metaverse-transit-token", image: "cover", position: 0 },
        { projectSlug: "castaway-sauce", image: "full", position: 23 },
        { projectSlug: "kredit-report", image: "cover", position: 0 },
        { projectSlug: "metaverse-transit-token", image: "full", position: 45 },
        { projectSlug: "castaway-sauce", image: "full", position: 60 },
      ],
    },
    processHeading: "How we work together",
    processSteps: [
      {
        title: "Share what you need",
        description:
          "Tell me about your business, your current site if you have one, and what you want visitors to do.",
      },
      {
        title: "Plan the pages and tools",
        description:
          "We agree on the layout, the platform and the features before I start building.",
      },
      {
        title: "Build and test across devices",
        description:
          "I build your site and test every page on desktop, tablet and mobile, in the major browsers.",
      },
      {
        title: "Launch and hand over",
        description:
          "Your site goes live with backups and a speed check, set up so you can edit the content yourself.",
      },
    ],
    faqHeading: "Common questions",
    // TODO: Add FAQs about typical delivery time, number of revisions, and payment milestones once confirmed.
    faqs: [
      {
        question: "I am not sure which service I need. What now?",
        answer:
          "Send me your link and tell me what is bothering you. I will tell you what I would do first, even if it is a small fix.",
      },
      {
        question: "Shopify or WordPress?",
        answer:
          "Shopify if you mainly sell products. WordPress if you mainly publish pages and articles, or want full control over hosting. Custom code if neither fits.",
      },
      {
        question: "Is code written with AI safe to use?",
        answer:
          "It needs the same checks as any other code. I test it on real screens, fix what breaks and hand over the full code, so you are never locked in.",
      },
      {
        question: "Can you work from a Figma or PSD design?",
        answer:
          "Yes. I turn finished designs into working pages that you can edit.",
      },
      {
        question: "Where are you based and which languages do you speak?",
        answer: `I am based in ${profile.location} and work with clients worldwide. I speak ${profile.languages.join(", ")}.`,
      },
    ],
  },
  reviews: {
    heading: "What clients say",
    intro: `These are copied word for word from Fiverr, spelling included. My rating there is ${profile.fiverr.rating} from ${profile.fiverr.reviewCount} reviews.`,
    fiverrCta: `Read all ${profile.fiverr.reviewCount} reviews on Fiverr`,
  },
  about: {
    heading: "Hi, I’m Ariful Islam.",
    story: [
      `I am a Shopify and WordPress developer based in ${profile.location}. I have worked with clients worldwide since ${profile.freelancingSince}.`,
      `On Fiverr I am a ${profile.fiverr.level}. My rating is ${profile.fiverr.rating} from ${profile.fiverr.reviewCount} reviews, and ${profile.fiverr.fiveStarCount} of those are five-star.`,
      "Today I help small brands in six ways: Shopify stores, AI automation, vibe coding, WordPress, platform migration and speed optimization. I use AI coding tools to build faster, and I check the work myself before you see it.",
      "When you hire me, you talk directly to the person building your site.",
    ],
    photoTile: {
      location: `Based in ${profile.location}`,
      ratingTitle: "Top Rated on Fiverr",
      reviews: `${profile.fiverr.reviewCount} reviews`,
      checked: `Checked ${profile.fiverr.checkedDate}`,
    },
    experienceHeading: "Experience",
    skillsHeading: "What I work with",
    educationHeading: "Education",
    certificatesHeading: "Certificates",
    languagesHeading: "Languages",
  },
};

export const pagesContent: PagesContent =
  pagesContentSchema.parse(rawPagesContent);
