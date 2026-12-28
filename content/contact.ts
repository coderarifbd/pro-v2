import { z } from "zod";

const contactPageSchema = z.object({
  heading: z.string().min(1),
  intro: z.string().min(1),
  notSureOption: z.string().min(1),
  submitLabel: z.string().min(1),
  submittingLabel: z.string().min(1),
  successTitle: z.string().min(1),
  successBody: z.string().min(1),
  /** Short form in the closing tile on every page except /contact */
  quickForm: z.object({
    ariaLabel: z.string().min(1),
    messageLabel: z.string().min(1),
    messagePlaceholder: z.string().min(1),
    fullFormLabel: z.string().min(1),
  }),
  sidebarHeading: z.string().min(1),
  sidebarIntro: z.string().min(1),
  blogHeading: z.string().min(1),
  blogIntro: z.string().min(1),
  blogEmptyHeading: z.string().min(1),
  blogEmptyBody: z.string().min(1),
});

export type ContactPageContent = z.infer<typeof contactPageSchema>;

export const contactPageContent: ContactPageContent = contactPageSchema.parse({
  heading: "Start a project",
  intro:
    "Tell me about your store, your website or the task you want to automate. A few lines and a link to your current site, if you have one, are enough to start.",
  notSureOption: "Not sure yet",
  submitLabel: "Send message",
  submittingLabel: "Sending...",
  successTitle: "Message sent",
  successBody:
    "Thank you. Your message came straight to my inbox, and I will read it myself.",
  quickForm: {
    ariaLabel: "Send a short message",
    messageLabel: "What do you need?",
    messagePlaceholder: "A few lines and a link to your site, if you have one",
    fullFormLabel: "Use the full form",
  },
  sidebarHeading: "Other ways to reach me",
  sidebarIntro:
    "Prefer email, or want to look at my Fiverr profile first? Both are here.",
  blogHeading: "Blog",
  blogIntro:
    "Step-by-step guides to fixing common WordPress errors.",
  blogEmptyHeading: "No articles here yet",
  blogEmptyBody:
    "I am moving my WordPress guides over from my old site. If your site is broken right now, tell me what you see and I can help.",
});
