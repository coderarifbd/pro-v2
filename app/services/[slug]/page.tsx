import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Star } from "lucide-react";
import {
  getProjects,
  getServiceBySlug,
  profile,
  reviews,
  services,
} from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildServiceJsonLd, pageMetadata } from "@/lib/seo";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service not found" };

  return pageMetadata(
    service.title,
    service.shortDescription,
    `/services/${service.slug}`
  );
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const visibleProjects = getProjects();
  const relatedProjects = visibleProjects.filter((project) =>
    service.relatedProjectSlugs.includes(project.slug)
  );

  const matchingReview = reviews.find(
    (review) => review.client === service.featuredReviewClient
  );

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: service.title, path: `/services/${service.slug}` },
    ]),
    buildServiceJsonLd(service),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="space-y-[76px]">
      {/* Hero: white title tile beside mint deliverables tile */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-[20px]">
        <div className="lg:col-span-7 bg-tile tile-lg flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-menu text-muted hover:text-green interactive-color"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All services</span>
            </Link>
            <h1 className="text-h1 text-ink">{service.title}</h1>
            <p className="text-intro text-muted">{service.shortDescription}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button href="/contact" variant="primary" size="lg">
              {profile.copy.primaryCta}
            </Button>
            <Button
              href={profile.links.fiverr}
              external
              variant="secondary"
              size="lg"
            >
              <span>{profile.copy.secondaryCta}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-mint text-ink tile-lg flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <h2 className="text-tile-title text-ink">What is included</h2>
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

          <div className="flex flex-wrap gap-2 pt-2">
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
      </section>

      {/* The problem in plain words + who it is for */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-[20px]">
        <div className="lg:col-span-7 bg-tile tile-lg space-y-4">
          <h2 className="text-h2 text-ink">Why clients ask for this</h2>
          <p className="text-intro text-muted">{service.problem}</p>
        </div>

        <div className="lg:col-span-5 bg-tile tile-lg space-y-4">
          <h2 className="text-tile-title text-ink">Good fit for</h2>
          <p className="text-body text-muted">{service.whoItIsFor}</p>
        </div>
      </section>

      {/* Related projects */}
      {relatedProjects.length > 0 && (
        <section aria-labelledby="related-work-heading" className="space-y-[24px]">
          <h2 id="related-work-heading" className="text-h2 text-ink">
            {service.relatedHeading ?? "Related work"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
            {relatedProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="bg-tile tile-sm tile-link flex items-start justify-between gap-4 md:last:odd:col-span-2"
              >
                <div className="space-y-2">
                  <h3 className="text-tile-title text-ink">{project.title}</h3>
                  <p className="text-[16px] text-muted">{project.summary}</p>
                  <p className="text-[15px] font-medium text-green">
                    {project.platform.join(" · ")}
                  </p>
                </div>
                <span
                  className="inline-flex items-center justify-center w-10 h-10 rounded-[14px] bg-page text-ink shrink-0"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* One matching review */}
      {matchingReview && (
        <section className="bg-green text-tile tile-lg space-y-5">
          <div
            className="flex items-center gap-1"
            role="img"
            aria-label={`${matchingReview.rating} out of 5 stars`}
          >
            {Array.from({ length: matchingReview.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="w-5 h-5 fill-tile text-tile"
                aria-hidden="true"
              />
            ))}
          </div>
          <blockquote className="text-h2 text-tile max-w-[900px]">
            “{matchingReview.text}”
          </blockquote>
          <p className="text-[18px] text-mint">
            {matchingReview.client}
            {matchingReview.country ? ` · ${matchingReview.country}` : ""}
            {matchingReview.repeatClient ? " · Repeat client" : ""}
          </p>
        </section>
      )}

      {/* Service FAQ */}
      {service.faqs.length > 0 && (
        <section aria-labelledby="service-faq-heading" className="space-y-[24px]">
          <h2 id="service-faq-heading" className="text-h2 text-ink">
            Questions about {service.inSentence}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
            {service.faqs.map((faq) => (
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
      )}
    </div>
    </>
  );
}
