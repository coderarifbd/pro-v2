import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { buildBreadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata(
  "Privacy",
  "What information the contact form on coderarif.com collects and how it is used.",
  "/privacy"
);

export default function PrivacyPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy", path: "/privacy" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <article className="bg-tile tile-lg space-y-8 max-w-[920px]">
        <header className="space-y-4">
          <h1 className="text-h1 text-ink">Privacy</h1>
          <p className="text-intro text-muted">
            This site keeps things simple. Here is what the contact form
            collects and what I do with it.
          </p>
        </header>

        <div className="space-y-6 text-body text-ink max-w-[68ch]">
          <section className="space-y-2">
            <h2 className="text-tile-title text-ink">
              What the contact form collects
            </h2>
            <p className="text-muted">
              When you send a message through the contact form, you provide your
              name, email address, an optional website link, the type of service
              you need, and your message. The site also checks your IP address
              for a few minutes to block spam. It is not saved with your
              message.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-tile-title text-ink">How it is used</h2>
            <p className="text-muted">
              Your message is sent directly to my inbox ({profile.links.email})
              through Resend, an email delivery service, so I can reply. I do not sell your
              details, share them with third parties for marketing, or add you
              to a mailing list without asking.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-tile-title text-ink">Deleting your message</h2>
            <p className="text-muted">
              If you would like me to delete a message you sent, write
              to{" "}
              <a
                href={`mailto:${profile.links.email}`}
                className="text-green underline underline-offset-4 hover:text-ink interactive-color"
              >
                {profile.links.email}
              </a>{" "}
              and I will remove it.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
