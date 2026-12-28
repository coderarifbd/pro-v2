import {
  servicesListSchema,
  homeServicesListSchema,
  type Service,
  type HomeServiceTile,
} from "@/lib/validation";

const rawServices: Service[] = [
  {
    slug: "landing-pages",
    title: "Landing pages",
    shortDescription:
      "WordPress and Elementor pages designed to get leads and sales.",
    whoItIsFor:
      "Small businesses, coaches, authors, speakers and SaaS teams launching an offer or running ads.",
    problem:
      "A cluttered or slow page loses visitors before they understand what you offer or why they should trust you.",
    deliverables: [
      "Custom responsive landing page built in WordPress and Elementor Pro",
      "Clear page structure focused on your main call to action",
      "Lead capture forms with Gravity Forms or Mailchimp integration",
      "Cross-browser and mobile checks so every section holds up on phones",
    ],
    platforms: ["WordPress", "Elementor Pro", "Gravity Forms", "Mailchimp"],
    relatedProjectSlugs: ["metaverse-transit-token"],
    featuredReviewClient: "Roman Dann",
    // TODO: Add service-specific delivery time, revision policy, and payment terms when ready
    faqs: [
      {
        question: "Which tools do you use for landing pages?",
        answer:
          "I build landing pages in WordPress with Elementor Pro, and connect forms to Gravity Forms or Mailchimp and email automation.",
      },
      {
        question: "Will the page work properly on phones and tablets?",
        answer:
          "Yes. Every page is built to be responsive and checked across devices and browsers before handover.",
      },
    ],
  },
  {
    slug: "wordpress-websites",
    title: "WordPress websites",
    shortDescription:
      "Custom, responsive business sites, Figma or PSD to WordPress.",
    whoItIsFor:
      "Small businesses, coaches, authors, speakers and real estate agents who need a clean site they can easily update.",
    problem:
      "Outdated templates and hard-to-edit layouts make your business look smaller than it is and slow down simple updates.",
    deliverables: [
      "Custom, responsive WordPress website built with Elementor Pro",
      "Figma or PSD designs turned into clean, editable WordPress pages",
      "Theme and plugin customization matched to your requirements",
      "Speed and Core Web Vitals optimization",
    ],
    platforms: ["WordPress", "Elementor Pro", "PHP", "HTML", "CSS", "JavaScript"],
    relatedProjectSlugs: ["dr-todd-talks", "rg-capital-partners"],
    featuredReviewClient: "jmalikjr1",
    faqs: [
      {
        question: "Can you build my site from a Figma or PSD design?",
        answer:
          "Yes. I convert Figma and PSD designs into responsive WordPress and Elementor websites.",
      },
      {
        question: "Can I edit text and pages myself after launch?",
        answer:
          "Yes. I build sites in WordPress with Elementor so you can update text, images and pages without touching code.",
      },
    ],
  },
  {
    slug: "sales-funnels",
    title: "Sales funnels",
    shortDescription:
      "ClickFunnels builds, and rebuilding an existing funnel in WordPress.",
    whoItIsFor:
      "Coaches, authors, speakers and online businesses selling programs, books, workshops or services.",
    problem:
      "Broken steps, mismatched pages or high monthly funnel fees get in the way of turning visitors into leads and buyers.",
    deliverables: [
      "New funnel pages built in ClickFunnels",
      "Rebuilding an existing ClickFunnels funnel inside WordPress and Elementor",
      "Email list and automation connections with Mailchimp",
      "Responsive layouts tested across desktop and mobile",
    ],
    platforms: ["ClickFunnels", "WordPress", "Elementor Pro", "Mailchimp"],
    relatedProjectSlugs: ["dr-todd-talks"],
    featuredReviewClient: "Roman Dann",
    faqs: [
      {
        question: "Can you move my existing ClickFunnels funnel to WordPress?",
        answer:
          "Yes. I rebuild existing ClickFunnels funnels in WordPress with Elementor while keeping your pages responsive and easy to edit.",
      },
    ],
  },
  {
    slug: "ecommerce",
    title: "Online stores",
    shortDescription:
      "Shopify store refreshes, WooCommerce setup and customization.",
    whoItIsFor:
      "eCommerce brands and small businesses selling physical or digital products online.",
    problem:
      "A dated storefront or clunky product pages make shoppers hesitate right before they buy.",
    deliverables: [
      "Shopify store refreshes to give your storefront a cleaner, modern look",
      "WooCommerce setup and customization on WordPress",
      "Fixes for WooCommerce layout, PHP and CSS issues",
      "Responsive product and checkout checks across devices",
    ],
    platforms: ["Shopify", "WooCommerce", "WordPress", "PHP", "CSS"],
    relatedProjectSlugs: ["castaway-sauce"],
    featuredReviewClient: "HSEnergy",
    faqs: [
      {
        question: "Do you work with both Shopify and WooCommerce?",
        answer:
          "Yes. I handle Shopify store refreshes as well as full WooCommerce setup and customization on WordPress.",
      },
    ],
  },
  {
    slug: "migration",
    title: "Move to WordPress",
    shortDescription:
      "From Webflow, Wix, ClickFunnels or an AI-built site to WordPress.",
    whoItIsFor:
      "Business owners ready to leave closed platforms or AI-generated sites behind and own their website on WordPress.",
    problem:
      "Platform lock-in, rising monthly bills or rigid AI-built layouts make it hard to grow and customize your website.",
    deliverables: [
      "Rebuild your Webflow, Wix, ClickFunnels or AI-built site in WordPress",
      "Host-to-host WordPress migrations with full backups",
      "Clean, responsive Elementor layouts you can manage yourself",
      "Post-migration checks across devices and browsers",
    ],
    platforms: ["WordPress", "Elementor Pro", "Webflow", "ClickFunnels"],
    relatedProjectSlugs: ["dr-todd-talks", "rg-capital-partners"],
    featuredReviewClient: "melodiva100",
    faqs: [
      {
        question: "Do you build websites on Wix?",
        answer:
          "No. I move sites away from Wix and rebuild them in WordPress so you have full control.",
      },
      {
        question: "Can you also move an existing WordPress site to a new host?",
        answer:
          "Yes. I handle WordPress migrations, backups and host transfers cleanly.",
      },
    ],
  },
  {
    slug: "fixes-and-security",
    title: "Fixes, speed and security",
    shortDescription:
      "WordPress, PHP, CSS and WooCommerce bugs, malware removal, speed optimization.",
    whoItIsFor:
      "Site owners dealing with broken layouts, slow load times, plugin conflicts or a hacked WordPress site.",
    problem:
      "Small bugs, slow pages or security issues quietly cost you customers and search rankings every day.",
    deliverables: [
      "Fixing WordPress, PHP, CSS, jQuery and WooCommerce bugs",
      "Cross-device and cross-browser compatibility fixes",
      "Speed optimization and Core Web Vitals improvements",
      "Malware removal, security hardening and clean backups",
    ],
    platforms: ["WordPress", "WooCommerce", "PHP", "CSS", "JavaScript", "jQuery"],
    relatedProjectSlugs: ["dr-todd-talks", "castaway-sauce"],
    featuredReviewClient: "Haval",
    faqs: [
      {
        question: "Can you help with a small CSS or layout bug?",
        answer:
          "Yes. I handle both small targeted CSS or PHP fixes and larger speed, security or WooCommerce issues.",
      },
      {
        question: "Do you remove malware from hacked WordPress sites?",
        answer:
          "Yes. Malware removal, backups and WordPress security hardening are part of this service.",
      },
    ],
  },
];

const rawHomeServices: HomeServiceTile[] = [
  {
    title: "Landing pages and funnels",
    description:
      "WordPress, Elementor and ClickFunnels pages built to get leads and sales.",
    href: "/services/landing-pages",
  },
  {
    title: "Business websites",
    description:
      "Custom, responsive WordPress sites, including Figma or PSD to WordPress.",
    href: "/services/wordpress-websites",
  },
  {
    title: "Online stores",
    description:
      "Shopify store refreshes and WooCommerce setup and customization.",
    href: "/services/ecommerce",
  },
  {
    title: "Moves, fixes and speed",
    description:
      "Move to WordPress from Webflow, Wix or ClickFunnels, plus bug fixes, speed and security.",
    href: "/services/migration",
  },
];

export const services: Service[] = servicesListSchema.parse(rawServices);
export const homeServices: HomeServiceTile[] =
  homeServicesListSchema.parse(rawHomeServices);
