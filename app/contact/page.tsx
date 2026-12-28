import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { profile, services } from "@/lib/content";
import { contactPageContent } from "@/content/contact";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { LocalTime } from "@/components/contact/LocalTime";
import { TrustLine } from "@/components/ui/TrustLine";
import { JsonLd } from "@/components/ui/JsonLd";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact",
  description: contactPageContent.intro,
  alternates: {
    canonical: absoluteUrl("/contact"),
  },
};

export default function ContactPage() {
  const serviceOptions = [
    ...services.map((service) => service.title),
    contactPageContent.notSureOption,
  ];

  const whatsappHref = profile.links.whatsapp
    ? `https://wa.me/${profile.links.whatsapp.replace(/[^0-9]/g, "")}`
    : null;

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <section
      aria-labelledby="contact-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-[20px] items-start"
    >
      {/* White tile with the contact form */}
      <div className="lg:col-span-8 bg-tile tile-lg space-y-8">
        <div className="space-y-4 max-w-[660px]">
          <h1 id="contact-heading" className="text-h1 text-ink">
            {contactPageContent.heading}
          </h1>
          <p className="text-intro text-muted">{contactPageContent.intro}</p>
        </div>

        <ContactForm serviceOptions={serviceOptions} />
      </div>

      {/* Mint sidebar tile with direct contact details */}
      <aside
        aria-label="Direct contact options"
        className="lg:col-span-4 bg-mint text-ink tile-sm space-y-5"
      >
        <div className="space-y-2">
          <h2 className="text-tile-title text-ink">
            {contactPageContent.sidebarHeading}
          </h2>
          <p className="text-[16px] text-muted">
            {contactPageContent.sidebarIntro}
          </p>
        </div>

        <CopyEmailButton email={profile.links.email} />

        <a
          href={profile.fiverr.url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-[18px] bg-tile px-5 py-4 flex items-center justify-between gap-3 hover:bg-green hover:text-tile interactive-color group"
        >
          <div className="space-y-0.5">
            <p className="text-[14px] text-muted group-hover:text-mint">
              Fiverr
            </p>
            <p className="text-[17px] font-semibold">
              {profile.copy.secondaryCta}
            </p>
          </div>
          <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
        </a>

        {/* WhatsApp button stays hidden until number is added in content/profile.ts */}
        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[18px] bg-tile px-5 py-4 flex items-center justify-between gap-3 hover:bg-green hover:text-tile interactive-color group"
          >
            <div className="space-y-0.5">
              <p className="text-[14px] text-muted group-hover:text-mint">
                WhatsApp
              </p>
              <p className="text-[17px] font-semibold">Message on WhatsApp</p>
            </div>
            <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
          </a>
        )}

        <LocalTime timezone={profile.timezone} location={profile.location} />

        {/* Reply time stays hidden until added in content/profile.ts */}
        {profile.replyTime && (
          <p className="text-[15px] text-muted">{profile.replyTime}</p>
        )}

        <div className="pt-2">
          <TrustLine showCheckedDate />
        </div>
      </aside>
    </section>
    </>
  );
}
