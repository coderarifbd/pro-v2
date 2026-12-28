import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { homeContent } from "@/content/home";
import type { Project } from "@/lib/content";
import { MotionToggleButton } from "@/components/sections/HomeMotionContext";
import { ProjectCover } from "@/components/ui/ProjectCover";

interface HomeWorkStripProps {
  projects: Project[];
}

function ProjectCardContent({
  project,
  enableTransition = false,
}: {
  project: Project;
  enableTransition?: boolean;
}) {
  return (
    <>
      <ProjectCover
        project={project}
        sizes="(max-width: 640px) 320px, 400px"
        transition={enableTransition}
      />

      <div className="flex items-start justify-between gap-4 pt-5">
        <div className="space-y-1 min-w-0">
          <h3 className="text-tile-title text-ink">{project.title}</h3>
          <p className="text-[16px] text-muted">{project.type}</p>
        </div>
        <span
          className="inline-flex items-center justify-center w-10 h-10 rounded-[14px] bg-page text-ink shrink-0"
          aria-hidden="true"
        >
          <ArrowUpRight className="w-5 h-5" />
        </span>
      </div>
    </>
  );
}

export function HomeWorkStrip({ projects }: HomeWorkStripProps) {
  if (projects.length === 0) return null;

  return (
    <section aria-labelledby="home-work-heading" className="space-y-[24px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="home-work-heading" className="text-h2 text-ink">
          {homeContent.sections.recentWork.heading}
        </h2>

        <div className="flex flex-wrap items-center gap-3">
          <MotionToggleButton />
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] bg-tile text-ink text-menu hover:bg-green hover:text-tile interactive-color"
          >
            <span>{homeContent.sections.recentWork.ctaLabel}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="marquee-viewport">
        <div className="marquee-track marquee-left">
          {/* Primary interactive group */}
          <div className="marquee-group">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="w-[320px] sm:w-[440px] shrink-0 bg-tile rounded-[28px] p-5 tile-link block"
              >
                <ProjectCardContent project={project} enableTransition />
              </Link>
            ))}
          </div>

          {/* Seamless duplicate group — aria-hidden and non-focusable */}
          <div className="marquee-group marquee-clone" aria-hidden="true">
            {projects.map((project) => (
              <div
                key={`clone-${project.slug}`}
                className="w-[320px] sm:w-[440px] shrink-0 bg-tile rounded-[28px] p-5"
              >
                <ProjectCardContent project={project} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
