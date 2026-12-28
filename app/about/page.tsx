import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Check, MapPin, Star } from "lucide-react";
import { getVisibleExperience, profile } from "@/lib/content";
import { pagesContent } from "@/content/pages";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildPersonJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "About",
  pagesContent.about.story.slice(0, 2).join(" "),
  "/about"
);

export default function AboutPage() {
  const { about } = pagesContent;
  const visibleExperience = getVisibleExperience();

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
    buildPersonJsonLd(),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="space-y-[76px]">
      {/* Story tile beside photo tile */}
      <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_310px] xl:grid-cols-[minmax(0,1fr)_350px] gap-[20px]">
        <div className="bg-tile tile-lg flex flex-col justify-between gap-6">
          <div className="space-y-6">
          <h1 className="text-h1 text-ink">{about.heading}</h1>
          <div className="space-y-4 text-intro text-muted max-w-[760px]">
            {about.story.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-2">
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

        <div className="bg-mint text-ink rounded-[28px] overflow-hidden p-5 flex flex-col justify-end sm:max-lg:flex-row sm:gap-5">
          {/* Mobile: the photo runs to the tile edges, cut off at the card.
              Tablet and desktop: it sits in its own white box. */}
          <div className="relative aspect-[100/82] -mx-5 sm:shrink-0 sm:rounded-[20px] sm:overflow-hidden sm:bg-tile sm:max-lg:m-0 sm:max-lg:w-[280px] sm:max-lg:self-stretch sm:max-lg:aspect-auto lg:mx-0 lg:my-auto lg:aspect-square">
            <Image
              src={profile.photo}
              alt={profile.photoAlt}
              fill
              priority
              sizes="(max-width: 639px) 100vw, 320px"
              className="object-cover object-top"
            />
          </div>

          <div className="relative bg-tile -mx-5 -mb-5 p-6 lg:p-4 space-y-5 sm:m-0 sm:rounded-[20px] sm:max-lg:flex-1">
            <div className="space-y-1.5">
              <p className="text-tile-title text-ink">{profile.name}</p>
              <p className="text-[17px] font-medium leading-[1.35] text-balance text-green">
                {profile.jobTitle}
              </p>
              <p className="flex items-center gap-2 text-[16px] text-muted">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{about.photoTile.location}</span>
              </p>
            </div>

            <a
              href={profile.fiverr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block space-y-2 rounded-[14px] bg-page p-4 text-ink hover:bg-mint interactive-color"
            >
              <span className="flex items-center gap-2 whitespace-nowrap">
                <Star className="w-5 h-5 shrink-0 fill-green text-green" aria-hidden="true" />
                <span className="text-[36px] font-semibold leading-none tracking-[-0.04em]">
                  {profile.fiverr.rating}
                </span>
                <span className="text-[16px] text-muted">
                  {about.photoTile.reviews}
                </span>
                <ArrowUpRight className="w-5 h-5 shrink-0 ml-auto" aria-hidden="true" />
              </span>
              <span className="block">
                <span className="block text-[16px] font-semibold leading-[1.35]">
                  {about.photoTile.ratingTitle}
                </span>
                <span className="block text-[15px] leading-[1.35] text-muted">
                  {about.photoTile.checked}
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section aria-labelledby="experience-heading" className="space-y-[24px]">
        <h2 id="experience-heading" className="text-h2 text-ink">
          {about.experienceHeading}
        </h2>
        <div className="space-y-[20px]">
          {visibleExperience.map((item) => (
            <article key={`${item.role}-${item.company}`} className="bg-tile tile-lg space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-tile-title text-ink">
                  {item.role}, {item.company}
                </h3>
                {item.period && (
                  <p className="text-[16px] font-medium text-green">
                    {item.period}
                  </p>
                )}
              </div>

              {item.bullets.length > 0 && (
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-body text-muted"
                    >
                      <Check
                        className="w-5 h-5 text-green shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Skills grouped by use */}
      <section aria-labelledby="skills-heading" className="space-y-[24px]">
        <h2 id="skills-heading" className="text-h2 text-ink">
          {about.skillsHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
          {profile.skillGroups.map((group) => (
            <div key={group.label} className="bg-tile tile-sm space-y-4">
              <h3 className="text-tile-title text-ink">{group.label}</h3>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-[14px] bg-page text-[16px] font-medium text-ink"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education, languages, certificates */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-[20px]">
        <div className="lg:col-span-7 bg-tile tile-sm space-y-4">
          <h2 className="text-tile-title text-ink">{about.educationHeading}</h2>
          {profile.education.map((edu) => (
            <div key={edu.degree} className="space-y-1">
              <p className="text-[18px] font-semibold text-ink">{edu.degree}</p>
              <p className="text-[16px] text-muted">
                {edu.institution}, {edu.year}
              </p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 bg-mint tile-sm space-y-4">
          <h2 className="text-tile-title text-ink">{about.languagesHeading}</h2>
          <ul className="flex flex-wrap gap-2.5">
            {profile.languages.map((language) => (
              <li
                key={language}
                className="px-4 py-2 rounded-[14px] bg-tile text-[16px] font-medium text-ink"
              >
                {language}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-12 bg-tile tile-sm space-y-5">
          <h2 className="text-tile-title text-ink">
            {about.certificatesHeading}
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {profile.certificates.map((cert) => (
              <li
                key={`${cert.title}-${cert.year}`}
                className="flex items-baseline justify-between gap-4 rounded-[16px] bg-page px-5 py-4 md:last:odd:col-span-2"
              >
                <div className="space-y-0.5">
                  <p className="text-[18px] font-semibold leading-[1.3] text-ink">
                    {cert.title}
                  </p>
                  <p className="text-[16px] text-muted">{cert.issuer}</p>
                </div>
                <span className="text-[16px] font-medium text-green">
                  {cert.year}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
    </>
  );
}
