import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeContent } from "@/content/home";
import { pagesContent } from "@/content/pages";

export function HomeProcess() {
  const { process } = homeContent.sections;

  return (
    <section aria-labelledby="home-process-heading" className="space-y-[24px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="home-process-heading" className="text-h2 text-ink">
          {process.heading}
        </h2>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] bg-tile text-ink text-menu hover:bg-green hover:text-tile interactive-color"
        >
          <span>{process.ctaLabel}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>

      {/* Same steps as the Services page, edited in content/pages.ts */}
      <ol className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[20px]">
        {pagesContent.services.processSteps.map((step, index) => (
          <li
            key={step.title}
            className="bg-tile tile-sm flex flex-col gap-8"
          >
            <span
              className="inline-flex items-center justify-center w-12 h-12 rounded-[14px] bg-mint text-[20px] font-semibold text-ink"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <div className="space-y-3">
              <h3 className="text-tile-title text-ink">{step.title}</h3>
              <p className="text-body text-muted">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
