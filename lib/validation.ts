import { z } from "zod";

export const navItemSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

export const profileSchema = z.object({
  name: z.string().min(1),
  handle: z.string().min(1),
  jobTitle: z.string().min(1),
  location: z.string().min(1),
  timezone: z.string().min(1),
  photo: z.string().min(1),
  photoAlt: z.string().min(1),
  freelancingSince: z.string().min(1),
  fiverr: z.object({
    level: z.string().min(1),
    rating: z.number().min(0).max(5),
    reviewCount: z.number().int().positive(),
    fiveStarCount: z.number().int().positive(),
    checkedDate: z.string().min(1),
    url: z.string().url(),
  }),
  languages: z.array(z.string().min(1)).min(1),
  worksWith: z.array(z.string().min(1)).min(1),
  links: z.object({
    website: z.string().url(),
    email: z.string().email(),
    fiverr: z.string().url(),
    linkedin: z.string().url(),
    instagram: z.string().url(),
    facebook: z.string().url(),
    whatsapp: z.string(),
  }),
  replyTime: z.string(),
  skillGroups: z.array(
    z.object({
      label: z.string().min(1),
      items: z.array(z.string().min(1)).min(1),
    })
  ),
  experience: z.array(
    z.object({
      role: z.string().min(1),
      company: z.string().min(1),
      period: z.string(),
      visible: z.boolean(),
      bullets: z.array(z.string().min(1)),
    })
  ),
  education: z.array(
    z.object({
      degree: z.string().min(1),
      institution: z.string().min(1),
      year: z.string().min(1),
    })
  ),
  certificates: z.array(
    z.object({
      title: z.string().min(1),
      issuer: z.string().min(1),
      year: z.string().min(1),
    })
  ),
  navigation: z.array(navItemSchema).min(1),
  footerLinks: z.array(navItemSchema).min(1),
  copy: z.object({
    siteTitle: z.string().min(1),
    siteDescription: z.string().min(1),
    skipToContent: z.string().min(1),
    primaryCta: z.string().min(1),
    secondaryCta: z.string().min(1),
    menuOpenLabel: z.string().min(1),
    menuCloseLabel: z.string().min(1),
    trustLine: z.string().min(1),
    footerHeading: z.string().min(1),
    footerBody: z.string().min(1),
  }),
});

export type Profile = z.infer<typeof profileSchema>;

export const serviceFaqSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

export const serviceSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  /** The title as it reads mid-sentence, e.g. "moving to WordPress" */
  inSentence: z.string().min(1),
  shortDescription: z.string().min(1),
  whoItIsFor: z.string().min(1),
  problem: z.string().min(1),
  deliverables: z.array(z.string().min(1)).min(1),
  platforms: z.array(z.string().min(1)).min(1),
  relatedHeading: z.string().min(1).optional(),
  relatedProjectSlugs: z.array(z.string().min(1)),
  /** Leave out when no review matches this service */
  featuredReviewClient: z.string().min(1).optional(),
  faqs: z.array(serviceFaqSchema),
});

export const servicesListSchema = z.array(serviceSchema).min(1);
export type Service = z.infer<typeof serviceSchema>;

export const homeServiceTileSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  href: z.string().min(1),
});

export const homeServicesListSchema = z.array(homeServiceTileSchema).min(1);
export type HomeServiceTile = z.infer<typeof homeServiceTileSchema>;

export const reviewSchema = z.object({
  id: z.string().min(1),
  client: z.string().min(1),
  country: z.string().min(1).optional(),
  rating: z.number().int().min(1).max(5),
  text: z.string().min(1),
  repeatClient: z.boolean(),
  featuredOnHome: z.boolean(),
});

export const reviewsListSchema = z.array(reviewSchema).min(1);
export type Review = z.infer<typeof reviewSchema>;

export const projectCategorySchema = z.enum([
  "WordPress",
  "Shopify",
  "Landing page",
]);

export const projectFrontmatterSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  client: z.string().min(1),
  type: z.string().min(1),
  category: projectCategorySchema,
  platform: z.array(z.string().min(1)).min(1),
  year: z.string().optional(),
  liveUrl: z.string().url().optional(),
  quote: z
    .object({
      text: z.string().min(1),
      author: z.string().min(1),
    })
    .optional(),
  visible: z.boolean(),
  order: z.number().int().positive(),
});

export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;

export const postFrontmatterSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format"),
  category: z.string().min(1),
  oldUrl: z.string().min(1),
  published: z.boolean(),
});

export type PostFrontmatter = z.infer<typeof postFrontmatterSchema>;

export const homeContentSchema = z.object({
  hero: z.object({
    heading: z.string().min(1),
    intro: z.string().min(1),
    highlights: z.array(z.string().min(1)).min(1),
    ratingTile: z.object({
      title: z.string().min(1),
      detail: z.string().min(1),
      ariaLabel: z.string().min(1),
    }),
    photoTile: z.object({
      role: z.string().min(1),
      tagline: z.string().min(1),
      badge: z.string().min(1),
      meta: z.string().min(1),
    }),
  }),
  sections: z.object({
    process: z.object({
      heading: z.string().min(1),
      ctaLabel: z.string().min(1),
    }),
    spotlight: z.object({
      projectSlug: z.string().min(1),
      heading: z.string().min(1),
      body: z.string().min(1),
      quote: z.string().min(1),
      quoteAuthor: z.string().min(1),
      imageAlt: z.string().min(1),
      ctaLabel: z.string().min(1),
    }),
    faq: z.object({
      heading: z.string().min(1),
      items: z
        .array(
          z.object({
            question: z.string().min(1),
            answer: z.string().min(1),
          })
        )
        .min(1),
    }),
    recentWork: z.object({
      heading: z.string().min(1),
      ctaLabel: z.string().min(1),
    }),
    services: z.object({
      heading: z.string().min(1),
      ctaLabel: z.string().min(1),
    }),
    reviews: z.object({
      heading: z.string().min(1),
      ctaLabel: z.string().min(1),
    }),
    posts: z.object({
      heading: z.string().min(1),
      ctaLabel: z.string().min(1),
    }),
  }),
});

export type HomeContent = z.infer<typeof homeContentSchema>;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  website: z
    .string()
    .trim()
    .refine(
      (value) => {
        if (!value) return true;
        try {
          const normalized = /^https?:\/\//i.test(value)
            ? value
            : `https://${value}`;
          new URL(normalized);
          return true;
        } catch {
          return false;
        }
      },
      { message: "Please check this web address, or leave it blank." }
    ),
  service: z.string().trim().min(1, "Please pick one, or choose “Not sure yet”."),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more about your project (at least 10 characters).")
    .max(5000, "Message is too long (maximum 5000 characters)."),
  company: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
