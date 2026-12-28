# Build brief: coderarif.com portfolio (Next.js)

You are a senior front-end engineer with strong art direction. Build the complete portfolio website described here. Read the whole file before writing code.

**Visual reference:** open `design-reference.html` in a browser and read its code before you write anything. It is the approved home page. Match its layout, sizes, colors, radii, spacing and motion. Rebuild it as clean Next.js components. Do not paste the file in and do not use an iframe.

**If this folder already has an older version of the site** (dark cinema theme, or a colorful theme with "shops, coaches, authors, gyms"): remove those styles, sections and packages such as GSAP and Lenis. Keep the project setup and content files, and update them where this brief differs.

## 0. How to work

1. Work in the phases listed in section 11. Do one phase, run the build, fix every error, tell me what to check in the browser, then **stop and wait for me to say "next"**.
2. Use only the facts in section 2. Never invent clients, reviews, numbers, results, logos or awards. If something is missing, put a clear `TODO:` in the content file and list it for me. Never show a TODO, lorem ipsum or an empty section on the live page: hide that item instead.
3. Client reviews must stay word for word, including their spelling.
4. All text, projects, reviews and services live in content files, never hardcoded inside components.
5. I am on Windows 11. Give commands that work in PowerShell.

## 1. Goal

A visitor (small business owner, coach, author, speaker, eCommerce brand, mostly in the US, UK and Europe) should think two things within five seconds: "this person makes beautiful websites" and "many people already trust him". Then they should contact me.

- Main action everywhere: **Start a project** (goes to `/contact`)
- Second action: **See my Fiverr reviews** (opens Fiverr in a new tab)

## 2. Real facts (the only source of truth)

### Person
- Name: Ariful Islam. Handle: coderarif
- Based in Bangladesh, works with clients worldwide
- Freelancing on Fiverr since December 2018
- Fiverr level: **Top Rated Seller**
- Rating: **4.9 from 518 reviews**, 505 of them five-star (checked 28 December 2026)
- Languages: English, Bengali, Hindi, Spanish
- Works with: small businesses, coaches, real estate agents, SaaS, eCommerce brands

### Links
- Website: https://coderarif.com
- Email: arif@coderarif.com
- Fiverr: https://www.fiverr.com/coderarif
- LinkedIn: https://www.linkedin.com/in/coderarif
- Instagram: https://www.instagram.com/coderarif
- Facebook: https://www.facebook.com/coderarif
- WhatsApp: `TODO: number` (hide the button until I add it)

### Services
| Slug | Service | What it covers |
|---|---|---|
| `landing-pages` | Landing pages | WordPress and Elementor pages designed to get leads and sales |
| `wordpress-websites` | WordPress websites | Custom, responsive business sites, Figma or PSD to WordPress |
| `sales-funnels` | Sales funnels | ClickFunnels builds, and rebuilding an existing funnel in WordPress |
| `ecommerce` | Online stores | Shopify store refreshes, WooCommerce setup and customization |
| `migration` | Move to WordPress | From Webflow, Wix, ClickFunnels or an AI-built site to WordPress |
| `fixes-and-security` | Fixes, speed and security | WordPress, PHP, CSS and WooCommerce bugs, malware removal, speed optimization |

I move sites *away from* Wix. Do not write that I build in Wix. Show no prices.

### Skills
WordPress, Elementor Pro, Webflow, ClickFunnels, Shopify, WooCommerce, Mailchimp and email automation, Gravity Forms, PHP, JavaScript, jQuery, HTML, CSS.

### Experience
**WordPress Developer and Elementor Expert, Fiverr, December 2018 to present**
- Designs and builds responsive WordPress sites with Elementor
- Customizes themes and plugins to client requirements
- Fixes bugs and compatibility issues across devices and browsers
- Improves speed and Core Web Vitals
- Handles migrations, backups and security
- Sets up and customizes WooCommerce stores

**WordPress Developer, MOMURJOR IT** (`TODO: confirm company spelling and dates`, hide until confirmed)

### Education and certificates
- B.Sc. in Computer Science and Engineering, Eastern University, Bangladesh, 2020
- Certified Email Marketing Specialist, DigitalMarketer, 2017
- WordPress Development (eCommerce and WooCommerce), Mamurjor IT Institute, 2016
- WordPress Optimization (SEO, speed, security), Mamurjor IT Institute, 2016
- PHP Developer, WebBang, 2016
- Web Design, Open IT, 2015

### Portfolio projects
1. **Castaway Sauce Company** (`castaway-sauce`): Shopify store refresh, live December 2026. Owner's words: "What a difference!!"
2. **Dr. Todd Talks** (`dr-todd-talks`): drtoddtalks.com, website for a motivational speaker, author and mental health advocate. Speaking, coaching and workshop pages, a blog, media (video, podcast, interviews) and a books section. WordPress, Elementor, SEO.
3. **Metaverse Transit Token** (`metaverse-transit-token`): landing page for a crypto token project, July 2022. WordPress.
4. **RG Capital Partners** (`rg-capital-partners`): website for a real estate investment group in the US Midwest. WordPress.
5. **Kredit Report** (`kredit-report`): site for a service that reports rent payments to help people build credit. (`TODO: platform and year`)

Images are already in `/public/projects/<slug>/cover.jpg` for the first three and RG Capital Partners. Kredit Report has no image yet: keep it hidden until I add one. I may add `full.jpg` (full-page screenshot), `mobile.jpg` and `before.jpg` later: show those parts only when the file exists. Never create fake screenshots.

### Client reviews (from Fiverr, exact text)
| Client | Country | Rating | Review |
|---|---|---|---|
| jmalikjr1 | United States | 5 | Great experience! Very professional, responsive, and easy to work with. The final result was exactly what I needed and delivered with great quality. Highly recommend! |
| HSEnergy | United Kingdom | 5 | Great work again from Ariful. We have used Ariful previously as he is continually consistent with the high quality of work delivered. |
| rivern123 | United Kingdom | 5 | Exceeded expectations, very fast delivery and just what I was looking for. Highly recommend ! |
| Roman Dann | United States | 5 | this guy is amazing! He knows his stuff with landing pages and website. I will definitely use him again! thank you my friend |
| Conversion Go | Germany | 5 | thank you so much! like always you did a great job! |
| mdrep411 | not shown | 5 | Second job in a row. On time and well done. For me, it's all about trust, good work ethic, and great skills, and Ari has all 3. I highly recommend him. He's my go-to guy. |
| taxxpress406 | not shown | 5 | He was the most honest, knowledgeable, kind and helpful person. If you don't know about websites he is the best for you. |
| melodiva100 | not shown | 5 | Coderarif did a perfect job migrating the website to the new host. |
| Haval | Canada | 5 | Excellent work on a small CSS issue I had. Thank you! |
| itsonechinon | United States | 5 | Went above and beyond! |
| gekko_photonics | Poland | 5 | Thank you! it is a second and not last cooperation! |

Where the country is "not shown", leave it out. HSEnergy and Conversion Go are repeat clients: say so.

### Existing blog posts (I will bring over the content)
- How to Fix "Error Establishing a Database Connection" in WordPress, 16 March 2025, old URL `/how-to-fix-error-establishing-a-database-connection-in-wordpress/`
- Fixing the 500 Internal Server Error in WordPress, 17 January 2025, old URL `/500-internal-server-error-in-wordpress/`
- WordPress White Screen of Death: Causes and How to Fix It, 14 January 2025, old URL `/wordpress-white-screen-of-death-causes-and-how-to-fix-it/`

## 3. Design: soft tiles

Modern, simple and calm. A light grey-green page with white rounded tiles, one strong green, very large headlines and real screenshots of my work. The work is the most colorful thing on the page.

### Color tokens
| Token | Hex | Use |
|---|---|---|
| `page` | `#EDF0EE` | Page background |
| `tile` | `#FFFFFF` | Tiles, header |
| `ink` | `#10261E` | Text, main buttons, closing tile |
| `muted` | `#4B5F57` | Secondary text |
| `green` | `#1D6B4C` | Rating tile, stars, hover on buttons and links |
| `mint` | `#CFE0D6` | Soft highlight tiles |

Use no other colors. White text only on `ink` and `green`.

### Type
**Instrument Sans** through `next/font`, weights 400, 500, 600. One family for the whole site.
| Style | Size | Weight | Line height | Letter spacing |
|---|---|---|---|---|
| H1 | `clamp(42px, 5.6vw, 80px)` | 600 | 1.03 | -0.04em |
| H2 | `clamp(32px, 3.4vw, 48px)` | 600 | 1.08 | -0.035em |
| Tile title | 27px | 600 | 1.15 | -0.02em |
| Intro text | 20px | 400 | 1.5 | 0 |
| Body | 18px | 400 | 1.5 | 0 |
| Menu | 16px | 500 | 1.5 | 0 |

### Tiles and spacing
- Tile radius 28px, header 24px, buttons 14 to 16px. No borders and no shadows: tiles stand out by color only.
- Gap between tiles 20px. Page padding 20px. Content width up to 1400px.
- Tile padding `clamp(28px, 4vw, 56px)` for large tiles, 32px for small ones.
- About 76px of space above each new section.
- Tiles in one row can have different widths. Avoid long pages of identical boxes.

### Avoid
Gradients, shadows, glass effects, glowing shapes, emoji as icons, small uppercase labels above headings, numbered sections, skill percentage bars, typewriter text, number counters, custom cursors, loading screens.

## 4. Motion

1. **Work strip**: project tiles move slowly left in an endless loop, edge to edge (70s per loop).
2. **Review strip**: the same, moving right (80s per loop).
3. Both strips stop while hovered or while something inside has keyboard focus. One "Pause motion" button controls both.
4. **Tiles that are links** rise 6px on hover (350ms, `cubic-bezier(.2,.8,.2,1)`).
5. **Buttons and links**: 200ms color change.
6. **Opening a project**: the cover grows into the case study header with the View Transitions API. If unsupported, load normally.

Build the strips with CSS keyframes: two identical groups side by side, moved by -50%. The second group is `aria-hidden` and has no focusable links. Do not add an animation or smooth-scroll library, and do not fade sections in on scroll. With `prefers-reduced-motion`, strips stand still and can be scrolled sideways by hand, and the second group is hidden.

## 5. Tech

- Latest stable Next.js with App Router, TypeScript strict, React Server Components by default. Client components only where interaction needs them.
- Tailwind CSS with the tokens above as theme variables.
- Content: MDX files for projects and posts, typed TypeScript files for services, reviews and profile. Validate frontmatter with Zod so a broken file fails the build.
- Contact form: Server Action, Zod, Resend for email, honeypot field and a simple rate limit. Keys in `.env.local`, with a `.env.example`.
- Images through `next/image` with correct `sizes`. Fonts through `next/font`.
- Icons: Lucide for interface icons, simple inline SVG for social icons.

```
app/            routes
components/     ui/, sections/
content/        projects/*.mdx, posts/*.mdx, services.ts, reviews.ts, profile.ts
lib/            content loaders, seo helpers, validation
public/         projects/<slug>/, images/
```

## 6. Shared parts

- **Header**: a white tile at the top. Name on the left; Work, Services, About, Blog and the dark "Start a project" button on the right. Stays at the top while scrolling, with 20px of space above it. The current page is marked in the menu.
- **Mobile menu**: under 768px show only the name and a menu button. It opens a full-screen white panel with large links and "Start a project", traps focus and closes with Escape. This replaces the wrapped menu in the reference.
- **Footer**: the dark "Tell me about your website." tile from the reference, then a simple row with page links, social links and the copyright year.
- **Trust line** (reused): "Top Rated on Fiverr. 4.9 from 518 reviews." linked to Fiverr. Numbers come from `profile.ts` with the date they were checked.

## 7. Pages

### Home `/`
Same order as `design-reference.html`:
1. **Hero**: large white tile with "Websites that make your business look its best.", the intro text and "Start a project". Beside it the green 4.9 tile (links to Fiverr) and the mint tile with my photo.
2. **Recent work**: moving strip with four projects, then a link "See all work".
3. **Services**: four white tiles: Landing pages and funnels, Business websites, Online stores, "Moves, fixes and speed". Each links to the matching service page.
4. **What clients say**: moving strip with the six reviews shown in the reference, and "Read all 518 reviews on Fiverr".
5. **Latest posts**: three tiles with title, date and reading time.
6. **Closing tile and footer**.

### Services `/services`
Large white tile with the H1 and intro. Then one wide tile per service, all six: who it is for, what you get, platforms used. Then the process, five FAQs and a call to action. Write FAQ answers only from section 2. Mark anything about delivery time, revisions or payment as TODO for me.

### Service details `/services/[slug]`
Hero with a white title tile and a mint tile listing what is included. Then the problem in plain words, related projects, one matching review, FAQ, call to action.

### Portfolio `/portfolio`
Heading, filter by type (WordPress, Shopify, Landing page) stored in the URL, project tiles in two columns with the first one full width, name and type under each cover. No moving strip here. Filters with zero projects are hidden.

### Portfolio details `/portfolio/[slug]`
1. White tile with the project name and one-line summary, then a full-width cover tile
2. Mint tile with the facts: client, type, platform, year, live link
3. The situation, what I did, the result. Write only what section 2 supports and leave TODO questions for me about the rest. No invented percentages.
4. Full-page screenshot in a scrollable browser frame, plus mobile view
5. Before and after slider, only if `before.jpg` exists. Usable by keyboard.
6. Client quote if there is one
7. Next project link

### Reviews `/reviews`
Green tile with the 4.9 rating and star breakdown (505 five-star of 518), then all reviews in a masonry grid of white tiles, not moving, from section 2, link to the full list on Fiverr.

### About `/about`
White tile with a short first-person story beside a photo tile (`/public/images/ariful.png` is small, so show it at 160px at most until I add a larger one), experience, skills grouped by use, education, certificates, languages, call to action.

### Blog `/blog`
Newest post as one large tile, the others as tiles in two columns, category filter, search by title. Pagination after 10 posts.

### Single post `/blog/[slug]`
One wide white tile holding the article: title, date, reading time, table of contents (sticky on desktop), comfortable reading width, code blocks with a copy button, callouts, author box with trust line, related posts, share links.

### Contact `/contact`
- White tile with the form: name, email, website (optional), what do you need (the six services plus "Not sure yet"), message. Visible labels, inline errors, a loading state, and a clear success message on the same page.
- Beside it, a mint tile: email with copy button, Fiverr link, WhatsApp once added, my current local time (Asia/Dhaka).
- Do not promise a reply time. Leave it as a TODO.

### Others
- `not-found`: "This page doesn't exist." with links to Home and Work
- `/privacy`: simple page explaining what the contact form collects

## 8. Writing style

Plain, friendly, first person, short sentences. Say what the client gets. No "elevate", "seamless", "unleash", "cutting-edge", "passionate about". Buttons say exactly what happens.

## 9. SEO

- Unique title and description per page through the Metadata API, canonical URLs, Open Graph images generated with `next/og` in the site style.
- `sitemap.ts`, `robots.ts`, RSS feed for the blog.
- JSON-LD: Person and WebSite on home, Service on services, BlogPosting on posts, BreadcrumbList on inner pages. Do not add AggregateRating markup for my own reviews: search engines treat it as self-serving.
- Permanent redirects from the old WordPress URLs: the three posts above to `/blog/<slug>`, `/how-to` to `/blog`, `/my-template` to `/portfolio`. Keep the list in one file so I can add more. `/services` and `/contact` stay the same.

## 10. Quality bar

- Lighthouse mobile, production build: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 100
- LCP under 2.5s, CLS under 0.1. No layout shift from the strips: give every image a fixed ratio.
- WCAG AA contrast, visible focus rings, a skip link, full keyboard use, correct heading order, alt text on all images
- Test at 360, 768, 1024, 1440 and 1920px. No horizontal scroll.
- `npm run build` and lint pass with no errors, no console errors, no broken links

## 11. Phases (stop after each one)

1. **Setup**: project, tokens, fonts, content files with all of section 2, loaders and validation, header, footer. Show a simple `/styleguide` page with colors, type and buttons (remove it in phase 6).
2. **Header, mobile menu and home hero**: compare side by side with `design-reference.html` at 1440px and fix every difference.
3. **Rest of home**: both moving strips, services, posts, footer, pause button and the reduced-motion version.
4. **Work and services**: portfolio, portfolio details, services, service details, reviews, about.
5. **Blog and contact**: MDX posts, blog pages, working form.
6. **Finish**: page transitions, SEO, redirects, 404, privacy, accessibility and speed fixes, README explaining how to add a project, review and post, and how to deploy.

At the end of every phase, list the open TODOs you need from me. Start with Phase 1 now.
