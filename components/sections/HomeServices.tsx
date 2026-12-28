import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { homeContent } from "@/content/home";
import { homeServices } from "@/content/services";

const spanClasses = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5",
];

export function HomeServices() {
  return (
    <section aria-labelledby="home-services-heading" className="space-y-[24px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="home-services-heading" className="text-h2 text-ink">
          {homeContent.sections.services.heading}
        </h2>

        <Link
          href="/services"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] bg-tile text-ink text-menu hover:bg-green hover:text-tile interactive-color"
        >
          <span>{homeContent.sections.services.ctaLabel}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-[20px]">
        {homeServices.map((service, index) => (
          <Link
            key={service.href}
            href={service.href}
            className={`${
              spanClasses[index] ?? "lg:col-span-6"
            } ${
              index === homeServices.length - 1 ? "bg-mint" : "bg-tile"
            } tile-lg tile-link flex flex-col justify-between gap-8 min-h-[230px]`}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-tile-title text-ink max-w-[360px]">
                {service.title}
              </h3>
              <span
                className="inline-flex items-center justify-center w-10 h-10 rounded-[14px] bg-page text-ink shrink-0"
                aria-hidden="true"
              >
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </div>

            <p className="text-body text-muted max-w-[520px]">
              {service.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
