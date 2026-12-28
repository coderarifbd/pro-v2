import Image from "next/image";
import { pagesContent } from "@/content/pages";
import { getProjects } from "@/lib/content";

/**
 * Project screenshots that move from top to bottom inside a still panel.
 * Only the cards move: the panel behind them never does.
 * Goes in the right column of a `tile-lg` hero, 20px from the tile edge on
 * large screens.
 */
export function WorkFilm() {
  const { film } = pagesContent.services;
  const projects = getProjects();

  // Frames without a screenshot are left out
  const frames = film.frames.flatMap((frame) => {
    const media = projects.find((item) => item.slug === frame.projectSlug)?.media;
    const src = media?.[frame.image];
    return src ? [{ ...frame, src }] : [];
  });

  if (frames.length < 3) return null;

  return (
    <div
      role="img"
      aria-label={film.label}
      className="relative overflow-hidden rounded-[20px] bg-mint h-[360px] lg:h-auto lg:min-h-[500px] lg:my-[calc(20px-clamp(28px,4vw,56px))] lg:mr-[calc(20px-clamp(28px,4vw,56px))]"
    >
      <div className="film-track absolute inset-x-0 top-0">
        {/* Two identical halves, so the loop has no visible seam */}
        {[...frames, ...frames].map((frame, index) => (
          <div key={index} className="px-8 pb-4">
            <div className="rounded-[14px] overflow-hidden bg-tile">
              <div className="flex items-center gap-1 h-4 px-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-mint" />
                <span className="w-1.5 h-1.5 rounded-full bg-mint" />
                <span className="w-1.5 h-1.5 rounded-full bg-mint" />
              </div>
              <div className="relative aspect-[16/9]">
                <Image
                  src={frame.src}
                  alt=""
                  fill
                  loading="eager"
                  sizes="300px"
                  className="object-cover"
                  style={{ objectPosition: `50% ${frame.position}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
