import { profileSchema, type Profile } from "@/lib/validation";

// Update these numbers in one place: every page reads them from here.
const fiverr = {
  level: "Top Rated Seller",
  rating: 4.9,
  reviewCount: 518,
  fiveStarCount: 505,
  checkedDate: "28 December 2026",
  url: "https://www.fiverr.com/coderarif",
};

const freelancingSince = "December 2018";

const jobTitle = "Shopify & WordPress Developer for Small Brands";

const rawProfile: Profile = {
  name: "Ariful Islam",
  handle: "coderarif",
  jobTitle,
  location: "Bangladesh",
  timezone: "Asia/Dhaka",
  photo: "/images/ariful-islam.webp",
  photoAlt: "Ariful Islam, Shopify and WordPress developer",
  freelancingSince,
  fiverr,
  languages: ["English", "Bengali", "Hindi", "Spanish"],
  worksWith: [
    "small businesses",
    "coaches",
    "real estate agents",
    "SaaS",
    "eCommerce brands",
  ],
  links: {
    website: "https://coderarif.com",
    email: "arif@coderarif.com",
    fiverr: fiverr.url,
    linkedin: "https://www.linkedin.com/in/coderarif",
    instagram: "https://www.instagram.com/coderarif",
    facebook: "https://www.facebook.com/coderarif",
    // TODO: Add WhatsApp number (button stays hidden until added)
    whatsapp: "",
  },
  // TODO: Add typical reply time for the Contact page (stays hidden until added)
  replyTime: "",
  skillGroups: [
    {
      label: "Stores and platforms",
      items: ["Shopify", "WordPress", "WooCommerce", "Elementor Pro", "Webflow", "ClickFunnels"],
    },
    {
      label: "AI and automation",
      items: ["AI automation", "Vibe coding", "Mailchimp and email automation"],
    },
    {
      label: "Speed",
      items: ["Core Web Vitals", "PageSpeed Insights"],
    },
    {
      label: "Code",
      items: ["Next.js", "React", "PHP", "JavaScript", "jQuery", "HTML", "CSS"],
    },
  ],
  experience: [
    {
      role: "Shopify & WordPress Developer",
      company: "Fiverr",
      period: `${freelancingSince} to present`,
      visible: true,
      bullets: [
        "Designs, builds and refreshes Shopify stores for small brands",
        "Sets up AI automation for repeated tasks",
        "Builds custom sites and tools with AI coding tools",
        "Builds and customizes WordPress and WooCommerce sites",
        "Moves sites and stores from one platform to another",
        "Improves speed, PageSpeed scores and Core Web Vitals",
      ],
    },
    {
      role: "WordPress Developer",
      // TODO: Confirm company spelling (MOMURJOR IT vs Mamurjor IT) and employment dates
      company: "MOMURJOR IT",
      period: "",
      visible: false,
      bullets: [],
    },
  ],
  education: [
    {
      degree: "B.Sc. in Computer Science and Engineering",
      institution: "Eastern University, Bangladesh",
      year: "2020",
    },
  ],
  certificates: [
    {
      title: "Certified Email Marketing Specialist",
      issuer: "DigitalMarketer",
      year: "2017",
    },
    {
      title: "WordPress Development (eCommerce and WooCommerce)",
      issuer: "Mamurjor IT Institute",
      year: "2016",
    },
    {
      title: "WordPress Optimization (SEO, speed, security)",
      issuer: "Mamurjor IT Institute",
      year: "2016",
    },
    {
      title: "PHP Developer",
      issuer: "WebBang",
      year: "2016",
    },
    {
      title: "Web Design",
      issuer: "Open IT",
      year: "2015",
    },
  ],
  navigation: [
    { label: "Work", href: "/portfolio" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
  ],
  footerLinks: [
    { label: "Work", href: "/portfolio" },
    { label: "Services", href: "/services" },
    { label: "Reviews", href: "/reviews" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/privacy" },
  ],
  copy: {
    siteTitle: `Ariful Islam | ${jobTitle}`,
    siteDescription:
      `Shopify stores, AI automation, custom sites, WordPress, migrations and speed optimization for small brands. Rated ${fiverr.rating} on Fiverr from ${fiverr.reviewCount} reviews.`,
    skipToContent: "Skip to content",
    primaryCta: "Start a project",
    secondaryCta: "See my Fiverr reviews",
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu",
    trustLine: `Top Rated on Fiverr. ${fiverr.rating} from ${fiverr.reviewCount} reviews.`,
    footerHeading: "Tell me about your website.",
    footerBody:
      "A dated store, a slow site, a move to a new platform or a task you are tired of doing by hand: send me a short note about it. It comes straight to me.",
  },
};

export const profile: Profile = profileSchema.parse(rawProfile);
