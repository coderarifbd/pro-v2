import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProjectBySlug, getProjects } from "@/lib/content";
import { parseProjectSections } from "@/lib/mdx-sections";
import { pagesContent } from "@/content/pages";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: absoluteUrl(`/portfolio/${project.slug}`),
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const allProjects = getProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    allProjects.length > 1
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : undefined;

  const sections = parseProjectSections(project.body);
  const afterForSlider = project.media.cover ?? project.media.full;

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Work", path: "/portfolio" },
    { name: project.title, path: `/portfolio/${project.slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <article className="space-y-[20px]">
      {/* 1. White tile with project name and one-line summary */}
      <header className="bg-tile tile-lg space-y-6">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-menu text-muted hover:text-green interactive-color"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to all work</span>
        </Link>

        <div className="space-y-4 max-w-[820px]">
          <h1 className="text-h1 text-ink">{project.title}</h1>
          <p className="text-intro text-muted">{project.summary}</p>
        </div>
      </header>

      {/* Full-width cover tile (shown when cover.jpg exists) */}
      {project.media.cover && (
        <div className="bg-tile rounded-[28px] p-4 sm:p-6">
          <div
            className="relative w-full aspect-[16/9] rounded-[20px] overflow-hidden bg-mint"
            style={{ viewTransitionName: `project-cover-${project.slug}` }}
          >
            <Image
              src={project.media.cover}
              alt={`${project.title} cover preview`}
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1352px"
              className="object-cover object-top"
            />
          </div>
        </div>
      )}

      {/* 2. Mint tile with facts */}
      <section
        aria-label="Project facts"
        className="bg-mint text-ink tile-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
      >
        <div className="space-y-1">
          <p className="text-[15px] text-muted">Client</p>
          <p className="text-[18px] font-semibold text-ink">{project.client}</p>
        </div>

        <div className="space-y-1">
          <p className="text-[15px] text-muted">Type</p>
          <p className="text-[18px] font-semibold text-ink">{project.type}</p>
        </div>

        <div className="space-y-1">
          <p className="text-[15px] text-muted">Platform</p>
          <p className="text-[18px] font-semibold text-ink">
            {project.platform.join(", ")}
          </p>
        </div>

        {project.year && (
          <div className="space-y-1">
            <p className="text-[15px] text-muted">Year</p>
            <p className="text-[18px] font-semibold text-ink">{project.year}</p>
          </div>
        )}

        {project.liveUrl && (
          <div className="space-y-1">
            <p className="text-[15px] text-muted">Live site</p>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[18px] font-semibold text-green hover:text-ink interactive-color break-all"
            >
              <span>{project.liveUrl.replace(/^https?:\/\//, "")}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        )}
      </section>

      {/* 3. The situation, what I did, the result */}
      {sections.length > 0 && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-[20px]">
          {sections.map((section) => (
            <div
              key={section.heading}
              className="bg-tile tile-sm space-y-4 flex flex-col"
            >
              <h2 className="text-tile-title text-ink">{section.heading}</h2>
              <div className="space-y-3 text-body text-muted">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* 4. Full-page screenshot in a scrollable browser frame + mobile view (only when files exist) */}
      {(project.media.full || project.media.mobile) && (
        <section
          aria-label="Full page and mobile views"
          className="grid grid-cols-1 lg:grid-cols-12 gap-[20px]"
        >
          {project.media.full && (
            <div
              className={`${
                project.media.mobile ? "lg:col-span-8" : "lg:col-span-12"
              } bg-tile tile-sm space-y-4`}
            >
              <h2 className="text-tile-title text-ink">Full page view</h2>
              <div className="rounded-[20px] overflow-hidden bg-page">
                <div className="px-4 py-3 bg-mint flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-tile" aria-hidden="true" />
                  <span className="w-3 h-3 rounded-full bg-tile" aria-hidden="true" />
                  <span className="w-3 h-3 rounded-full bg-tile" aria-hidden="true" />
                </div>
                <div className="max-h-[640px] overflow-y-auto">
                  <Image
                    src={project.media.full}
                    alt={`${project.title} full page screenshot`}
                    width={1440}
                    height={3200}
                    sizes="(max-width: 1024px) 100vw, 900px"
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>
          )}

          {project.media.mobile && (
            <div
              className={`${
                project.media.full ? "lg:col-span-4" : "lg:col-span-12"
              } bg-tile tile-sm space-y-4`}
            >
              <h2 className="text-tile-title text-ink">Mobile view</h2>
              <div className="max-w-[320px] mx-auto rounded-[24px] overflow-hidden bg-page">
                <div className="max-h-[640px] overflow-y-auto">
                  <Image
                    src={project.media.mobile}
                    alt={`${project.title} mobile screenshot`}
                    width={390}
                    height={1400}
                    sizes="320px"
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* 5. Before and after slider (only if before.jpg exists) */}
      {project.media.before && afterForSlider && (
        <section className="bg-tile tile-lg space-y-6">
          <h2 className="text-h2 text-ink">Before and after</h2>
          <BeforeAfterSlider
            beforeSrc={project.media.before}
            afterSrc={afterForSlider}
            title={project.title}
          />
        </section>
      )}

      {/* 6. Client quote (if present) */}
      {project.quote && (
        <section className="bg-green text-tile tile-lg space-y-4">
          <blockquote className="text-h2 text-tile max-w-[820px]">
            “{project.quote.text}”
          </blockquote>
          <p className="text-[18px] text-mint">— {project.quote.author}</p>
        </section>
      )}

      {/* 7. Next project link */}
      {nextProject && (
        <Link
          href={`/portfolio/${nextProject.slug}`}
          className="bg-tile tile-lg tile-link flex flex-wrap items-center justify-between gap-6"
        >
          <div className="space-y-1">
            <p className="text-[16px] text-muted">
              {pagesContent.portfolio.nextProjectLabel}
            </p>
            <p className="text-h2 text-ink">{nextProject.title}</p>
            <p className="text-[16px] text-muted">{nextProject.type}</p>
          </div>
          <span
            className="inline-flex items-center justify-center w-14 h-14 rounded-[16px] bg-ink text-tile shrink-0"
            aria-hidden="true"
          >
            <ArrowRight className="w-6 h-6" />
          </span>
        </Link>
      )}
    </article>
    </>
  );
}
