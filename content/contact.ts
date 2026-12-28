import { z } from "zod";

const contactPageSchema = z.object({
  heading: z.string().min(1),
  intro: z.string().min(1),
  notSureOption: z.string().min(1),
  submitLabel: z.string().min(1),
  submittingLabel: z.string().min(1),
  successTitle: z.string().min(1),
  successBody: z.string().min(1),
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
    "Tell me what you need for your website, store or funnel. Keep it short — a few lines and a link to your current site (if you have one) is plenty.",
  notSureOption: "Not sure yet",
  submitLabel: "Send project inquiry",
  submittingLabel: "Sending...",
  successTitle: "Message sent",
  successBody:
    "Thanks for reaching out. Your message is in my inbox and I will read it personally.",
  sidebarHeading: "Direct details",
  sidebarIntro:
    "Prefer to email directly or check my profile first? Use any of the links below.",
  blogHeading: "Blog",
  blogIntro:
    "Practical guides on fixing WordPress errors, keeping sites fast and managing websites without stress.",
  blogEmptyHeading: "Articles are on their way",
  blogEmptyBody:
    "My WordPress guides are being moved over from the previous site. If you are dealing with an urgent WordPress error right now, send me a message and I can help directly.",
});
