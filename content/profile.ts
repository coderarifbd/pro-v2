import { profileSchema, type Profile } from "@/lib/validation";

const rawProfile: Profile = {
  name: "Ariful Islam",
  handle: "coderarif",
  location: "Bangladesh",
  timezone: "Asia/Dhaka",
  photo: "/images/ariful-islam.webp",
  photoAlt: "Ariful Islam, WordPress developer and Elementor expert",
  freelancingSince: "December 2018",
  fiverr: {
    level: "Top Rated Seller",
    rating: 4.9,
    reviewCount: 518,
    fiveStarCount: 505,
    checkedDate: "28 December 2026",
    url: "https://www.fiverr.com/coderarif",
  },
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
    fiverr: "https://www.fiverr.com/coderarif",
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
      label: "WordPress and page builders",
      items: ["WordPress", "Elementor Pro", "Gravity Forms"],
    },
    {
      label: "Stores and funnels",
      items: ["WooCommerce", "Shopify", "ClickFunnels", "Webflow"],
    },
    {
      label: "Marketing and automation",
      items: ["Mailchimp and email automation"],
    },
    {
      label: "Code",
      items: ["PHP", "JavaScript", "jQuery", "HTML", "CSS"],
    },
  ],
  experience: [
    {
      role: "WordPress Developer and Elementor Expert",
      company: "Fiverr",
      period: "December 2018 to present",
      visible: true,
      bullets: [
        "Designs and builds responsive WordPress sites with Elementor",
        "Customizes themes and plugins to client requirements",
        "Fixes bugs and compatibility issues across devices and browsers",
        "Improves speed and Core Web Vitals",
        "Handles migrations, backups and security",
        "Sets up and customizes WooCommerce stores",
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
    siteTitle: "Ariful Islam — WordPress & Elementor Developer",
    siteDescription:
      "Websites for small businesses, coaches, authors, speakers and online stores. Top Rated on Fiverr with 4.9 from 518 reviews.",
    skipToContent: "Skip to content",
    primaryCta: "Start a project",
    secondaryCta: "See my Fiverr reviews",
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu",
    trustLine: "Top Rated on Fiverr. 4.9 from 518 reviews.",
    footerHeading: "Tell me about your website.",
    footerBody:
      "Send a short note about what you need. Whether it is a new site, a store refresh, a move to WordPress or a stubborn bug, I will reply directly.",
  },
};

export const profile: Profile = profileSchema.parse(rawProfile);
