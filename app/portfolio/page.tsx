import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProjects } from "@/lib/content";
import { pagesContent } from "@/content/pages";
import { buildBreadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { WorkFilm } from "@/components/sections/WorkFilm";
import { ProjectCover } from "@/components/ui/ProjectCover";

export const metadata: Metadata = pageMetadata(
  "Work",
  pagesContent.portfolio.intro,
  "/portfolio"
);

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
      <section className="bg-tile tile-lg overflow-hidden grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_330px] gap-10">
        <div className="space-y-8 self-center">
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
        </div>
        <WorkFilm />
      </section>

      {/* Two-column project grid with the first project full width */}
      <section aria-label="Projects">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
          {filteredProjects.map((project, index) => {
            const isLast = index === filteredProjects.length - 1;
            // First project is full width. So is the last one when it would
            // otherwise sit alone in a two-column row.
            const isWide = index === 0 || (isLast && index % 2 === 1);

            return (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className={`${
                  isWide ? "md:col-span-2" : ""
                } bg-tile rounded-[28px] p-5 sm:p-6 tile-link flex flex-col gap-5`}
              >
                <ProjectCover
                  project={project}
                  large={isWide}
                  priority={index === 0}
                  imageAspect={isWide ? "aspect-[16/9]" : "aspect-[16/10]"}
                  textAspect={
                    isWide ? "min-h-[240px] md:min-h-[360px]" : "aspect-[16/10]"
                  }
                  sizes={
                    isWide
                      ? "(max-width: 1440px) 100vw, 1350px"
                      : "(max-width: 768px) 100vw, 660px"
                  }
                />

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
              </Link>
            );
          })}
        </div>
      </section>
    </div>
    </>
  );
}
