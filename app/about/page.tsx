import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { getVisibleExperience, profile } from "@/lib/content";
import { pagesContent } from "@/content/pages";
import { Button } from "@/components/ui/Button";
import { TrustLine } from "@/components/ui/TrustLine";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildPersonJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "About",
  description: pagesContent.about.story[0],
  alternates: {
    canonical: absoluteUrl("/about"),
  },
};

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
      {/* Story tile beside photo tile (max 160px per Section 7) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-[20px]">
        <div className="lg:col-span-8 bg-tile tile-lg space-y-6">
          <h1 className="text-h1 text-ink">{about.heading}</h1>
          <div className="space-y-4 text-intro text-muted max-w-[680px]">
            {about.story.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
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

        <div className="lg:col-span-4 bg-mint text-ink tile-lg flex flex-col justify-between gap-6">
          <div className="relative w-[160px] h-[160px] rounded-[24px] bg-tile overflow-hidden">
            <Image
              src={profile.photo}
              alt={profile.photoAlt}
              fill
              priority
              sizes="160px"
              className="object-cover object-top"
            />
          </div>

          <div className="space-y-3">
            <p className="text-tile-title text-ink">{profile.name}</p>
            <p className="text-[16px] text-muted">
              Based in {profile.location} · Handle: @{profile.handle}
            </p>
            <TrustLine showCheckedDate />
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

      {/* Education, Certificates, Languages */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-[20px]">
        <div className="lg:col-span-7 bg-tile tile-lg space-y-5">
          <h2 className="text-h2 text-ink">{about.certificatesHeading}</h2>
          <ul className="space-y-3">
            {profile.certificates.map((cert) => (
              <li
                key={`${cert.title}-${cert.year}`}
                className="flex flex-wrap items-baseline justify-between gap-2 rounded-[16px] bg-page px-5 py-4"
              >
                <div className="space-y-0.5">
                  <p className="text-[18px] font-semibold text-ink">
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

        <div className="lg:col-span-5 flex flex-col gap-[20px]">
          <div className="bg-tile tile-sm space-y-4">
            <h2 className="text-tile-title text-ink">
              {about.educationHeading}
            </h2>
            {profile.education.map((edu) => (
              <div key={edu.degree} className="space-y-1">
                <p className="text-[18px] font-semibold text-ink">
                  {edu.degree}
                </p>
                <p className="text-[16px] text-muted">
                  {edu.institution} · {edu.year}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-mint tile-sm space-y-4">
            <h2 className="text-tile-title text-ink">
              {about.languagesHeading}
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {profile.languages.map((language) => (
                <span
                  key={language}
                  className="px-4 py-2 rounded-[14px] bg-tile text-[16px] font-medium text-ink"
                >
                  {language}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
