# coderarif.com Portfolio

Personal portfolio for **Ariful Islam (@coderarif)** built with Next.js (App Router), TypeScript strict mode, Tailwind CSS v4, Zod content validation, MDX, and Resend.

## Local Development (Windows 11 / PowerShell)

1. Install dependencies:
   ```powershell
   npm install
   ```

2. Create `.env.local` from `.env.example` and add your Resend API key:
   ```powershell
   Copy-Item .env.example .env.local
   ```
   Fill in `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, and `NEXT_PUBLIC_SITE_URL`.

3. Start the dev server:
   ```powershell
   npm run dev
   ```

4. Run lint and production build checks before deploying:
   ```powershell
   npm run lint
   npm run build
   ```

---

## How to Manage Content

All content is validated with Zod (`lib/validation.ts`). If a required field is missing or malformed, `npm run build` fails immediately so broken data never goes live.

### Add or update a project
1. Create a new `.mdx` file in `content/projects/<slug>.mdx` (copy `content/projects/castaway-sauce.mdx` as a template).
2. Required frontmatter fields: `slug`, `title`, `summary`, `client`, `type`, `category` (`WordPress`, `Shopify`, or `Landing page`), `platform` (array), `visible` (`true` / `false`), and `order` (integer). Optional: `year`, `liveUrl`, `quote`.
3. Add images under `public/projects/<slug>/`:
   - `cover.jpg` — shown on Home, `/portfolio`, and the project header. Until it exists, a text cover with the project summary is shown.
   - `full.jpg` — automatically enables the scrollable browser frame on `/portfolio/<slug>`.
   - `mobile.jpg` — automatically enables the mobile preview column.
   - `before.jpg` — automatically enables the keyboard-accessible Before & After slider.

### Add a Fiverr review
1. Open `content/reviews.ts` and add a new entry to `rawReviews`.
2. Keep the client's exact wording. Omit `country` if it is not shown on Fiverr.
3. Set `featuredOnHome: true` if you want it in the Home page moving strip, and `repeatClient: true` for repeat clients.
4. Update your overall Fiverr count and `checkedDate` in `content/profile.ts`.

### Add or publish a blog post
1. Create or edit an `.mdx` file in `content/posts/<slug>.mdx`.
2. Fill in `slug`, `title`, `description`, `date` (`YYYY-MM-DD`), `category`, `oldUrl`, and set `published: true`.
3. Write the article body using standard Markdown (`##` and `###` headings automatically build the sticky Table of Contents; fenced code blocks automatically get a Copy button; `<Callout title="...">...</Callout>` renders a mint callout tile).
4. Published posts automatically appear on `/blog`, `/blog/<slug>`, the Home `"Latest posts"` section, `/sitemap.xml`, and `/rss.xml`.

### Add permanent redirects
Edit `lib/redirects.ts` to add or update redirects from old WordPress URLs. `next.config.ts` loads directly from that file. Old post URLs go to `/blog` temporarily and switch to the post with a permanent redirect once it has `published: true`.

The Blog link stays out of the menu, footer and sitemap until at least one post is published.

### Update profile details (WhatsApp, reply time, experience)
Edit `content/profile.ts`:
- Add your WhatsApp number to `links.whatsapp` to automatically show the WhatsApp button on `/contact`.
- Set `replyTime` when you want to display a response-time note on `/contact`.
- Confirm spelling/dates and flip `visible: true` on the `MOMURJOR IT` experience item to display it on `/about`.

---

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Add environment variables in **Project Settings → Environment Variables**:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL` (`arif@coderarif.com`)
   - `CONTACT_FROM_EMAIL` (a verified sender on `coderarif.com` in Resend)
   - `NEXT_PUBLIC_SITE_URL` (`https://coderarif.com`)
4. Connect your custom domain `coderarif.com` in **Project Settings → Domains**.
5. Deploy — Vercel automatically runs `npm run build` and serves all static pages, Server Actions, redirects, OG images, sitemap, and RSS feed.
