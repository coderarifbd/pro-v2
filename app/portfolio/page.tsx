import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProjects } from "@/lib/content";
import { pagesContent } from "@/content/pages";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProjectLink } from "@/components/ui/ProjectLink";

export const metadata: Metadata = {
  title: "Work",
  description: pagesContent.portfolio.intro,
  alternates: {
    canonical: absoluteUrl("/portfolio"),
  },
};

const ALL_CATEGORIES = ["WordPress", "Shopify", "Landing page"] as const;

interface PortfolioPageProps {
  searchParams: Promise<{ type?: string }>;
}

export default async function PortfolioPage({
  searchParams,
}: PortfolioPageProps) {
  const { type } = await searchParams;
  const allProjects = getProjects();

  // Hide filters that have zero visible projects
  const availableCategories = ALL_CATEGORIES.filter((category) =>
    allProjects.some((project) => project.category === category)
  );

  const activeCategory = availableCategories.find(
    (category) => category.toLowerCase() === (type ?? "").toLowerCase()
  );

  const filteredProjects = activeCategory
    ? allProjects.filter((project) => project.category === activeCategory)
    : allProjects;

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Work", path: "/portfolio" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <div className="space-y-[40px]">
      {/* Hero tile with heading and URL-backed filters */}
      <section className="bg-tile tile-lg space-y-8">
        <div className="space-y-4 max-w-[760px]">
          <h1 className="text-h1 text-ink">{pagesContent.portfolio.heading}</h1>
          <p className="text-intro text-muted">
            {pagesContent.portfolio.intro}
          </p>
        </div>

        {availableCategories.length > 1 && (
          <nav
            aria-label="Filter projects by type"
            className="flex flex-wrap items-center gap-3"
          >
            <Link
              href="/portfolio"
              aria-current={!activeCategory ? "page" : undefined}
              className={`px-4 py-2.5 rounded-[14px] text-menu interactive-color ${
                !activeCategory
                  ? "bg-ink text-tile"
                  : "bg-page text-ink hover:bg-mint"
              }`}
            >
              {pagesContent.portfolio.allFilterLabel} ({allProjects.length})
            </Link>

            {availableCategories.map((category) => {
              const count = allProjects.filter(
                (p) => p.category === category
              ).length;
              const isSelected = activeCategory === category;

              return (
                <Link
                  key={category}
                  href={`/portfolio?type=${encodeURIComponent(category)}`}
                  aria-current={isSelected ? "page" : undefined}
                  className={`px-4 py-2.5 rounded-[14px] text-menu interactive-color ${
                    isSelected
                      ? "bg-ink text-tile"
                      : "bg-page text-ink hover:bg-mint"
                  }`}
                >
                  {category} ({count})
                </Link>
              );
            })}
          </nav>
        )}
      </section>

      {/* Two-column project grid with the first project full width */}
      <section aria-label="Projects">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
          {filteredProjects.map((project, index) => {
            const isFirst = index === 0;

            return (
              <ProjectLink
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className={`${
                  isFirst ? "md:col-span-2" : ""
                } bg-tile rounded-[28px] p-5 sm:p-6 tile-link flex flex-col gap-5`}
              >
                <div
                  className={`relative w-full ${
                    isFirst ? "aspect-[16/9]" : "aspect-[16/10]"
                  } rounded-[20px] overflow-hidden bg-mint`}
                  style={{ viewTransitionName: `project-cover-${project.slug}` }}
                >
                  {project.media.cover ? (
                    <Image
                      src={project.media.cover}
                      alt={`${project.title} — ${project.type}`}
                      fill
                      priority={isFirst}
                      sizes={
                        isFirst
                          ? "(max-width: 1440px) 100vw, 1350px"
                          : "(max-width: 768px) 100vw, 660px"
                      }
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full p-7 sm:p-10 flex flex-col justify-between">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-[16px] font-medium text-green">
                          {project.platform.join(" · ")}
                        </span>
                        {project.year && (
                          <span className="text-[16px] text-muted">
                            {project.year}
                          </span>
                        )}
                      </div>
                      <p
                        className={`${
                          isFirst ? "text-h2" : "text-[28px] font-semibold leading-[1.1] tracking-[-0.03em]"
                        } text-ink max-w-[540px]`}
                      >
                        {project.title}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex items-start justify-between gap-4 px-1">
                  <div className="space-y-1">
                    <h2 className="text-tile-title text-ink">
                      {project.title}
                    </h2>
                    <p className="text-[16px] text-muted">{project.type}</p>
                  </div>
                  <span
                    className="inline-flex items-center justify-center w-11 h-11 rounded-[14px] bg-page text-ink shrink-0"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
              </ProjectLink>
            );
          })}
        </div>
      </section>
    </div>
    </>
  );
}
