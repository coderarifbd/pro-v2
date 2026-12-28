import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeContent } from "@/content/home";
import type { Project } from "@/lib/content";

interface HomeSpotlightProps {
  projects: Project[];
}

export function HomeSpotlight({ projects }: HomeSpotlightProps) {
  const { spotlight } = homeContent.sections;
  const project = projects.find((item) => item.slug === spotlight.projectSlug);

  // Hidden until the project is visible and has a full-page screenshot
  if (!project?.media.full) return null;

  return (
    <section
      aria-labelledby="home-spotlight-heading"
      className="bg-ink text-tile rounded-[28px] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10"
    >
      <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[540px] rounded-[20px] overflow-hidden bg-mint">
        <Image
          src={project.media.full}
          alt={spotlight.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 660px"
          className="object-cover object-[50%_21%]"
        />
      </div>

      <div className="flex flex-col justify-between gap-10 p-2 sm:p-4 lg:py-8 lg:pr-8 lg:pl-0">
        <div className="space-y-5">
          <h2 id="home-spotlight-heading" className="text-h2 text-tile">
            {spotlight.heading}
          </h2>
          <p className="text-body text-mint">{spotlight.body}</p>
        </div>

        <figure className="space-y-3">
          <blockquote className="text-[20px] sm:text-[22px] font-medium leading-[1.4] text-tile">
            “{spotlight.quote}”
          </blockquote>
          <figcaption className="text-[16px] text-mint">
            {spotlight.quoteAuthor}
          </figcaption>
        </figure>

        <Link
          href={`/portfolio/${project.slug}`}
          className="self-start inline-flex items-center gap-2 px-5 py-3 rounded-[14px] bg-tile text-ink text-menu hover:bg-green hover:text-tile interactive-color"
        >
          <span>{spotlight.ctaLabel}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
