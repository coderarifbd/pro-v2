import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import { homeContent } from "@/content/home";
import { profile } from "@/content/profile";
import { Button } from "@/components/ui/Button";

export function HomeHero() {
  const { hero } = homeContent;

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-[20px]"
    >
      {/* Main white hero tile */}
      <div className="lg:col-span-8 bg-tile tile-lg flex flex-col justify-between gap-10 lg:min-h-[540px]">
        <div className="space-y-6">
          <h1 id="home-hero-heading" className="text-h1 text-ink max-w-[780px]">
            {hero.heading}
          </h1>
          <p className="text-intro text-muted max-w-[640px]">{hero.intro}</p>
        </div>

        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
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
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button>
          </div>

          <ul
            aria-label="Core focus areas"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[16px] font-medium text-muted pt-1"
          >
            {hero.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full bg-green shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right column: Green 4.9 tile + Mint photo tile */}
      <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-[1fr_auto] gap-[20px]">
        {/* Green 4.9 rating tile */}
        <a
          href={profile.fiverr.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={hero.ratingTile.ariaLabel}
          className="bg-green text-tile tile-sm tile-link flex flex-col justify-between gap-6 min-h-[250px]"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="w-5 h-5 fill-tile text-tile"
                />
              ))}
            </div>
            <ArrowUpRight className="w-6 h-6 shrink-0 text-tile" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <p className="text-[64px] sm:text-[72px] font-semibold leading-none tracking-[-0.04em] text-tile">
              {profile.fiverr.rating}
            </p>
            <p className="text-tile-title text-tile">
              {hero.ratingTile.title}
            </p>
            <p className="text-[16px] text-mint">
              {hero.ratingTile.detail}
            </p>
          </div>
        </a>

        {/* Mint photo tile — compact height with no empty vertical gap */}
        <div className="bg-mint text-ink rounded-[28px] p-[24px] flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="relative w-[84px] h-[84px] rounded-[20px] bg-tile overflow-hidden shrink-0">
              <Image
                src={profile.photo}
                alt={profile.photoAlt}
                fill
                priority
                sizes="84px"
                className="object-cover object-top"
              />
            </div>

            <div className="space-y-0.5 min-w-0">
              <p className="text-[22px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
                {profile.name}
              </p>
              <p className="text-[16px] font-medium leading-[1.3] text-green">
                {hero.photoTile.role}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[18px] font-semibold leading-[1.35] text-ink">
              {hero.photoTile.tagline}
            </p>
            <p className="flex items-center gap-2 text-[16px] font-medium text-ink">
              <Star
                className="w-4 h-4 fill-green text-green shrink-0"
                aria-hidden="true"
              />
              <span>{hero.photoTile.badge}</span>
            </p>
            <p className="text-[16px] leading-[1.4] text-muted">
              {hero.photoTile.meta}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
