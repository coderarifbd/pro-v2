import {
  servicesListSchema,
  homeServicesListSchema,
  type Service,
  type HomeServiceTile,
} from "@/lib/validation";

// TODO: Add delivery time, revision policy and payment terms per service when ready.
const rawServices: Service[] = [
  {
    slug: "shopify",
    title: "Shopify stores",
    inSentence: "Shopify stores",
    shortDescription:
      "A new look for a dated Shopify store, built around your products and your story.",
    whoItIsFor:
      "Small brands with good products and a store that still looks like the basic theme.",
    problem:
      "Shoppers decide quickly. When a store looks dated or the product page leaves questions open, they close the tab, however good the product is.",
    deliverables: [
      "A home page designed around what makes your brand different",
      "Product, collection and story pages in the same style",
      "Sections you can edit yourself in the Shopify theme editor",
      "Your products, prices and orders stay where they are",
      "Tested on phones, tablets and desktop",
    ],
    platforms: ["Shopify", "HTML", "CSS", "JavaScript"],
    relatedProjectSlugs: ["castaway-sauce"],
    faqs: [
      {
        question: "Will my store stay open while you work?",
        answer:
          "Yes. I build the new design in a separate copy of your theme. Customers keep seeing the current store until you approve the new one.",
      },
      {
        question: "Can I still change products and discounts myself?",
        answer:
          "Yes. Products, prices, discounts, text and photos all stay editable in your Shopify admin.",
      },
    ],
  },
  {
    slug: "ai-automation",
    title: "AI automation",
    inSentence: "AI automation",
    shortDescription:
      "The repetitive work around your website, handled automatically, with you in control.",
    whoItIsFor:
      "Small teams who lose hours every week to copying data, sorting enquiries and writing the same replies.",
    problem:
      "Small jobs add up: a lead copied into a sheet, a product description written from scratch, the same question answered again. They take time away from customers.",
    deliverables: [
      "A short list of the tasks worth automating first",
      "New enquiries sorted and sent to the right place",
      "First drafts of replies, product text or posts for you to approve",
      "Your forms, store and email list connected to each other",
      "A plain-language guide to how it works and how to switch it off",
    ],
    // TODO: Add the automation and AI tools you use (for example the workflow tool and AI model).
    platforms: ["Shopify", "WordPress", "Mailchimp", "Email"],
    relatedProjectSlugs: [],
    faqs: [
      {
        question: "Will AI send messages to my customers without me?",
        answer:
          "Only if you want it to. I suggest starting with drafts that you approve, then automating more once you trust the results.",
      },
      {
        question: "What should I automate first?",
        answer:
          "Something you do often, that follows the same steps each time, and where a mistake is easy to fix. Tell me what fills your week and we can pick one together.",
      },
    ],
  },
  {
    slug: "vibe-coding",
    title: "Vibe coding",
    inSentence: "vibe coding",
    shortDescription:
      "You describe the idea in plain words. I build it with AI coding tools and check the result by hand.",
    whoItIsFor:
      "Founders and small brands who need a custom site, landing page or small tool that a ready-made theme or plugin cannot give them.",
    problem:
      "AI tools can produce a first version fast. Getting it to work on every phone, load quickly and go live safely is where most people get stuck.",
    deliverables: [
      "A custom website, landing page or small web tool",
      "Working versions to click through while I build",
      "Projects you started with an AI tool, finished and fixed",
      "Checks on phones, tablets and the major browsers",
      "The full code, handed over to you",
    ],
    platforms: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    relatedProjectSlugs: [],
    faqs: [
      {
        question: "What is vibe coding?",
        answer:
          "Building software by describing what you want to an AI coding tool, then testing and correcting what it makes. The AI writes much of the code. I decide what gets built and check that it works.",
      },
      {
        question: "Can I see something you built this way?",
        answer:
          "You are looking at it. This website is custom code, built with AI coding tools, without WordPress or a page builder.",
      },
      {
        question: "Can you finish an app I started with an AI tool?",
        answer:
          "Yes. Send me the link or the code and tell me where it stopped working. I will look at it and tell you what it needs.",
      },
    ],
  },
  {
    slug: "wordpress",
    title: "WordPress websites",
    inSentence: "WordPress websites",
    shortDescription:
      "Business sites and landing pages you can edit yourself, plus fixes for the site you already have.",
    whoItIsFor:
      "Small businesses, coaches, authors and speakers who want a site they own and can update without a developer.",
    problem:
      "An outdated site makes your business look smaller than it is, and a site that is hard to edit turns every small change into a chore.",
    deliverables: [
      "A responsive website or landing page built with Elementor Pro",
      "Figma or PSD designs turned into editable pages",
      "WooCommerce stores set up and customized",
      "PHP, CSS, plugin and layout bugs fixed",
      "Malware removed, security tightened and backups set up",
    ],
    platforms: ["WordPress", "Elementor Pro", "WooCommerce", "PHP", "CSS"],
    relatedProjectSlugs: [
      "dr-todd-talks",
      "rg-capital-partners",
      "metaverse-transit-token",
      "kredit-report",
    ],
    featuredReviewClient: "jmalikjr1",
    faqs: [
      {
        question: "Can I edit text and pages myself after launch?",
        answer:
          "Yes. I build with Elementor, so you can update text, images and pages without touching code.",
      },
      {
        question: "Do you take on small fixes?",
        answer:
          "Yes. A single CSS or plugin problem is fine. Send me a link and a screenshot of what looks wrong.",
      },
    ],
  },
  {
    slug: "migration",
    title: "Platform migration",
    inSentence: "platform migration",
    shortDescription:
      "Move your site or store from one platform to another, with your content and links looked after.",
    whoItIsFor:
      "Businesses that have outgrown Wix, Webflow, ClickFunnels or WooCommerce, or are paying for a platform they no longer need.",
    problem:
      "Moving feels risky. Pages can go missing, old links can break, and nobody wants to find that out from a customer.",
    deliverables: [
      "Your pages, posts, products and images moved across",
      "Wix, Webflow and ClickFunnels sites rebuilt in WordPress or Shopify",
      "WooCommerce stores moved to Shopify",
      "WordPress sites moved to a new host, with a backup first",
      "Old addresses redirected to the new pages",
    ],
    platforms: ["Shopify", "WordPress", "WooCommerce", "Webflow", "ClickFunnels"],
    relatedProjectSlugs: [],
    featuredReviewClient: "melodiva100",
    faqs: [
      {
        question: "Which platform should I move to?",
        answer:
          "If you mainly sell products, Shopify is usually simpler to run. If you mainly publish pages and articles, WordPress gives you more freedom. Tell me what you do and I will say which one I would pick.",
      },
      {
        question: "Will I lose my Google rankings?",
        answer:
          "Rankings can move for a while after any migration. Keeping your content and redirecting every old address to its new page lowers that risk, so I do both.",
      },
      {
        question: "Can you move my site to Wix?",
        answer: "No. I move sites away from Wix, but I do not build on it.",
      },
    ],
  },
  {
    slug: "speed-optimization",
    title: "WordPress speed optimization",
    inSentence: "WordPress speed",
    shortDescription:
      "I find what slows your WordPress site down, fix it, and show you the before and after.",
    whoItIsFor:
      "Site owners with a slow WordPress or WooCommerce site, or a poor score in PageSpeed Insights.",
    problem:
      "People leave slow pages, and Google measures loading speed on real visits. The cause is usually a mix of heavy images, too many plugins and slow hosting.",
    deliverables: [
      "A PageSpeed Insights report before I start and after I finish",
      "Work on all three Core Web Vitals: LCP, INP and CLS",
      "Images, fonts, CSS and JavaScript made lighter",
      "Caching set up, and heavy plugins replaced or removed",
      "A backup before any change",
    ],
    platforms: ["WordPress", "WooCommerce", "PageSpeed Insights", "Core Web Vitals"],
    relatedProjectSlugs: [],
    faqs: [
      {
        question: "What are Core Web Vitals?",
        answer:
          "Three things Google measures on real visits: how fast the main content appears (LCP), how quickly the page reacts to a tap or click (INP), and how much the layout jumps around while loading (CLS).",
      },
      {
        question: "Can you promise a score of 100?",
        answer:
          "No, and be careful with anyone who does. The result depends on your theme, plugins and hosting. I test first, then tell you what is realistic for your site.",
      },
    ],
  },
];

const rawHomeServices: HomeServiceTile[] = [
  {
    title: "Shopify stores",
    description:
      "A new look for a dated store, built around your products and your story.",
    href: "/services/shopify",
  },
  {
    title: "AI automation",
    description:
      "Enquiries sorted, replies drafted and tools connected, so you do less by hand.",
    href: "/services/ai-automation",
  },
  {
    title: "Vibe coding",
    description:
      "Custom sites and small tools, built with AI and checked by hand.",
    href: "/services/vibe-coding",
  },
  {
    title: "WordPress websites",
    description:
      "Business sites and landing pages you can edit yourself, plus fixes for the site you have.",
    href: "/services/wordpress",
  },
  {
    title: "Platform migration",
    description:
      "Move from Wix, Webflow, ClickFunnels or WooCommerce to Shopify or WordPress.",
    href: "/services/migration",
  },
  {
    title: "WordPress speed optimization",
    description:
      "Better Core Web Vitals, with PageSpeed Insights reports before and after.",
    href: "/services/speed-optimization",
  },
];

export const services: Service[] = servicesListSchema.parse(rawServices);
export const homeServices: HomeServiceTile[] =
  homeServicesListSchema.parse(rawHomeServices);
