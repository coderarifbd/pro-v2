import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { getPosts, profile } from "@/lib/content";
import { contactPageContent } from "@/content/contact";
import { formatPostDate } from "@/lib/blog-utils";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return {
    ...pageMetadata("Blog", contactPageContent.blogIntro, "/blog"),
    // Keep the page out of search results while it has no posts.
    ...(getPosts().length === 0 && { robots: { index: false, follow: true } }),
  };
}

const POSTS_PER_PAGE = 10;

interface BlogPageProps {
  searchParams: Promise<{ category?: string; q?: string; page?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { category, q, page } = await searchParams;
  const allPosts = getPosts();

  const categories = Array.from(
    new Set(allPosts.map((post) => post.category))
  ).sort();

  const activeCategory = categories.find(
    (c) => c.toLowerCase() === (category ?? "").toLowerCase()
  );
  const query = (q ?? "").trim();

  const filtered = allPosts.filter((post) => {
    const matchesCategory = activeCategory
      ? post.category === activeCategory
      : true;
    const matchesQuery = query
      ? post.title.toLowerCase().includes(query.toLowerCase())
      : true;
    return matchesCategory && matchesQuery;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const currentPage = Math.min(
    totalPages,
    Math.max(1, Number.parseInt(page ?? "1", 10) || 1)
  );
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filtered.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  );

  const featuredPost =
    currentPage === 1 && !query && !activeCategory
      ? paginatedPosts[0]
      : undefined;
  const gridPosts = featuredPost ? paginatedPosts.slice(1) : paginatedPosts;

  const buildPageHref = (targetPage: number) => {
    const params = new URLSearchParams();
    if (activeCategory) params.set("category", activeCategory);
    if (query) params.set("q", query);
    if (targetPage > 1) params.set("page", String(targetPage));
    const qs = params.toString();
    return qs ? `/blog?${qs}` : "/blog";
  };

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <div className="space-y-[40px]">
      {/* Header tile with search & category filters */}
      <section className="bg-tile tile-lg space-y-8">
        <div className="space-y-4 max-w-[760px]">
          <h1 className="text-h1 text-ink">{contactPageContent.blogHeading}</h1>
          <p className="text-intro text-muted">
            {contactPageContent.blogIntro}
          </p>
        </div>

        {allPosts.length > 0 && (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Category filter */}
            {categories.length > 1 && (
              <nav
                aria-label="Filter posts by category"
                className="flex flex-wrap items-center gap-2.5"
              >
                <Link
                  href={query ? `/blog?q=${encodeURIComponent(query)}` : "/blog"}
                  aria-current={!activeCategory ? "page" : undefined}
                  className={`px-4 py-2.5 rounded-[14px] text-menu interactive-color ${
                    !activeCategory
                      ? "bg-ink text-tile"
                      : "bg-page text-ink hover:bg-mint"
                  }`}
                >
                  All ({allPosts.length})
                </Link>
                {categories.map((cat) => {
                  const selected = activeCategory === cat;
                  const params = new URLSearchParams();
                  params.set("category", cat);
                  if (query) params.set("q", query);
                  return (
                    <Link
                      key={cat}
                      href={`/blog?${params.toString()}`}
                      aria-current={selected ? "page" : undefined}
                      className={`px-4 py-2.5 rounded-[14px] text-menu interactive-color ${
                        selected
                          ? "bg-ink text-tile"
                          : "bg-page text-ink hover:bg-mint"
                      }`}
                    >
                      {cat}
                    </Link>
                  );
                })}
              </nav>
            )}

            {/* Search by title */}
            <form
              action="/blog"
              method="GET"
              role="search"
              className="flex items-center gap-2 w-full md:w-auto"
            >
              {activeCategory && (
                <input type="hidden" name="category" value={activeCategory} />
              )}
              <label htmlFor="blog-search" className="sr-only">
                Search posts by title
              </label>
              <div className="relative flex-1 md:w-[280px]">
                <Search
                  className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="blog-search"
                  name="q"
                  type="search"
                  defaultValue={query}
                  placeholder="Search by title..."
                  className="w-full pl-11 pr-4 py-2.5 rounded-[14px] bg-page text-[16px] text-ink placeholder:text-muted"
                />
              </div>
              <Button type="submit" variant="primary" size="sm">
                Search
              </Button>
            </form>
          </div>
        )}
      </section>

      {/* Empty state when no posts are published yet */}
      {allPosts.length === 0 ? (
        <section className="bg-mint tile-lg space-y-5">
          <h2 className="text-h2 text-ink">
            {contactPageContent.blogEmptyHeading}
          </h2>
          <p className="text-intro text-muted max-w-[680px]">
            {contactPageContent.blogEmptyBody}
          </p>
          <div className="pt-2">
            <Button href="/contact" variant="primary" size="lg">
              {profile.copy.primaryCta}
            </Button>
          </div>
        </section>
      ) : filtered.length === 0 ? (
        <section className="bg-tile tile-lg space-y-4">
          <h2 className="text-tile-title text-ink">No matching posts</h2>
          <p className="text-body text-muted">
            No articles matched “{query}”. Try a different word or clear the
            filter.
          </p>
          <div>
            <Button href="/blog" variant="secondary" size="md">
              Show all posts
            </Button>
          </div>
        </section>
      ) : (
        <div className="space-y-[20px]">
          {/* Newest post as one large tile */}
          {featuredPost && (
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="bg-tile tile-lg tile-link block space-y-5"
            >
              <div className="flex flex-wrap items-center gap-3 text-[15px] text-muted">
                <span className="px-3 py-1 rounded-[10px] bg-mint text-ink font-medium">
                  {featuredPost.category}
                </span>
                <span>{formatPostDate(featuredPost.date)}</span>
                <span>·</span>
                <span>{featuredPost.readingTimeMinutes} min read</span>
              </div>

              <h2 className="text-h2 text-ink max-w-[860px]">
                {featuredPost.title}
              </h2>

              <p className="text-intro text-muted max-w-[720px]">
                {featuredPost.description}
              </p>

              <span className="inline-flex items-center gap-2 text-[16px] font-medium text-green pt-1">
                <span>Read article</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>
          )}

          {/* Remaining posts in two columns */}
          {gridPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
              {gridPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="bg-tile tile-sm tile-link flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5 text-[15px] text-muted">
                      <span className="px-3 py-1 rounded-[10px] bg-page text-ink font-medium">
                        {post.category}
                      </span>
                      <span>{formatPostDate(post.date)}</span>
                      <span>·</span>
                      <span>{post.readingTimeMinutes} min read</span>
                    </div>
                    <h2 className="text-tile-title text-ink">{post.title}</h2>
                    <p className="text-body text-muted">{post.description}</p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-[16px] font-medium text-green">
                    <span>Read article</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          )}

          {/* Pagination after 10 posts */}
          {totalPages > 1 && (
            <nav
              aria-label="Blog pagination"
              className="flex items-center justify-between pt-4"
            >
              {currentPage > 1 ? (
                <Link
                  href={buildPageHref(currentPage - 1)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[14px] bg-tile text-ink text-menu hover:bg-green hover:text-tile interactive-color"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </Link>
              ) : (
                <span />
              )}

              <p className="text-[16px] text-muted">
                Page {currentPage} of {totalPages}
              </p>

              {currentPage < totalPages ? (
                <Link
                  href={buildPageHref(currentPage + 1)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[14px] bg-tile text-ink text-menu hover:bg-green hover:text-tile interactive-color"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </div>
      )}
    </div>
    </>
  );
}
