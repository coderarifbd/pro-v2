import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { services, profile } from "@/lib/content";
import { pagesContent } from "@/content/pages";
import { WorkFilm } from "@/components/sections/WorkFilm";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildServiceJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Services",
  pagesContent.services.intro,
  "/services"
);

export default function ServicesPage() {
  const { services: copy } = pagesContent;
  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]),
    ...services.map((service) => buildServiceJsonLd(service)),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="space-y-[76px]">
      {/* Hero white tile */}
      <section className="bg-tile tile-lg overflow-hidden grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_330px] gap-10">
        <div className="space-y-6 self-center">
          <h1 className="text-h1 text-ink max-w-[860px]">{copy.heading}</h1>
          <p className="text-intro text-muted max-w-[680px]">{copy.intro}</p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href="/contact" variant="primary" size="lg">
              {profile.copy.primaryCta}
            </Button>
            <Button href={profile.links.fiverr} external variant="secondary" size="lg">
              <span>{profile.copy.secondaryCta}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
        <WorkFilm />
      </section>

      {/* One wide tile per service — all six */}
      <section aria-label="All services" className="space-y-[20px]">
        {services.map((service, index) => (
          <article
            key={service.slug}
            className="bg-tile tile-lg grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <h2 className="text-h2 text-ink">{service.title}</h2>
                <p className="text-intro text-muted">
                  {service.shortDescription}
                </p>
              </div>

              <div className="space-y-2 pt-2">
                <p className="text-[15px] font-medium text-green">
                  Who it is for
                </p>
                <p className="text-[16px] text-muted">{service.whoItIsFor}</p>
              </div>

              <div className="pt-2">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[14px] bg-page text-ink text-menu hover:bg-green hover:text-tile interactive-color"
                >
                  <span>More about {service.inSentence}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className={`lg:col-span-7 rounded-[20px] p-6 sm:p-8 flex flex-col justify-between gap-6 ${
              index % 2 === 1 ? "bg-mint lg:order-first" : "bg-page"
            }`}>
              <div className="space-y-4">
                <h3 className="text-[20px] font-semibold text-ink">
                  What you get
                </h3>
                <ul className="space-y-3">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[17px] text-ink"
                    >
                      <Check
                        className="w-5 h-5 text-green shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 pt-2">
                <p className="text-[15px] font-medium text-muted">
                  Platforms and tools
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="px-3.5 py-1.5 rounded-[12px] bg-tile text-[15px] font-medium text-ink"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Process */}
      <section aria-labelledby="process-heading" className="space-y-[24px]">
        <h2 id="process-heading" className="text-h2 text-ink">
          {copy.processHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
          {copy.processSteps.map((step, index) => (
            <div
              key={step.title}
              className={`${
                index === 0 || index === 3 ? "bg-mint" : "bg-tile"
              } tile-sm space-y-3`}
            >
              <h3 className="text-tile-title text-ink">{step.title}</h3>
              <p className="text-body text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section aria-labelledby="services-faq-heading" className="space-y-[24px]">
        <h2 id="services-faq-heading" className="text-h2 text-ink">
          {copy.faqHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
          {copy.faqs.map((faq) => (
            <div
              key={faq.question}
              className="bg-tile tile-sm space-y-3 md:last:odd:col-span-2"
            >
              <h3 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-ink">
                {faq.question}
              </h3>
              <p className="text-body text-muted">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
    </>
  );
}
