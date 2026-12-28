import { ViewTransition } from "react";
import Image from "next/image";
import type { Project } from "@/lib/content";

interface ProjectCoverProps {
  project: Project;
  sizes: string;
  /** Aspect ratio classes for a real screenshot. */
  imageAspect?: string;
  /** Aspect ratio classes for the text cover shown until cover.jpg exists. */
  textAspect?: string;
  /** Larger type for full-width tiles. */
  large?: boolean;
  priority?: boolean;
  /** Set to false on duplicates: a transition name may appear once per page. */
  transition?: boolean;
}

const tones = [
  { tile: "bg-green text-tile", meta: "text-mint" },
  { tile: "bg-mint text-ink", meta: "text-muted" },
  { tile: "bg-ink text-tile", meta: "text-mint" },
  { tile: "bg-page text-ink", meta: "text-muted" },
];

export function ProjectCover({
  project,
  sizes,
  imageAspect = "aspect-[16/10]",
  textAspect = "aspect-[16/10]",
  large = false,
  priority = false,
  transition = true,
}: ProjectCoverProps) {
  if (!project.media.cover) {
    const tone = tones[(project.order - 1) % tones.length]!;

    return (
      <div
        className={`w-full ${textAspect} rounded-[20px] flex flex-col justify-between gap-6 p-6 ${
          large ? "sm:p-10" : "sm:p-7"
        } ${tone.tile}`}
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-x-3 text-[15px] font-medium ${tone.meta}`}
        >
          <span>{project.platform.join(", ")}</span>
          {project.year && <span>{project.year}</span>}
        </div>
        <p
          className={`text-balance ${
            large
              ? "text-h2 max-w-[760px]"
              : "text-[24px] sm:text-[28px] font-semibold leading-[1.15] tracking-[-0.03em]"
          }`}
        >
          {project.summary}
        </p>
      </div>
    );
  }

  const cover = (
    <div
      className={`relative w-full ${imageAspect} rounded-[20px] overflow-hidden bg-mint`}
    >
      <Image
        src={project.media.cover}
        alt={`${project.title} home page`}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-top"
      />
    </div>
  );

  if (!transition) return cover;

  return (
    <ViewTransition
      name={`project-cover-${project.slug}`}
      share="project-cover"
      default="none"
    >
      {cover}
    </ViewTransition>
  );
}
