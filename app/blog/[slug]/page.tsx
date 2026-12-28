import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getPostBySlug, getPosts, profile } from "@/lib/content";
import { extractToc, formatPostDate } from "@/lib/blog-utils";
import { MdxContent } from "@/components/mdx/MdxContent";
import { ShareButtons } from "@/components/mdx/ShareButtons";
import { TrustLine } from "@/components/ui/TrustLine";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  absoluteUrl,
  buildBlogPostingJsonLd,
  buildBreadcrumbJsonLd,
} from "@/lib/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: absoluteUrl(`/blog/${post.slug}`),
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const toc = extractToc(post.body);
  const relatedPosts = getPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);
  const canonicalUrl = absoluteUrl(`/blog/${post.slug}`);
  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
    buildBlogPostingJsonLd(post),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="space-y-[20px]">
      {/* One wide white tile holding the article */}
      <article className="bg-tile tile-lg space-y-10">
        <header className="space-y-6 max-w-[860px]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-menu text-muted hover:text-green interactive-color"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to blog</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-[15px] text-muted">
            <span className="px-3 py-1 rounded-[10px] bg-mint text-ink font-medium">
              {post.category}
            </span>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span>·</span>
            <span>{post.readingTimeMinutes} min read</span>
          </div>

          <h1 className="text-h1 text-ink">{post.title}</h1>
          <p className="text-intro text-muted">{post.description}</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sticky Table of Contents on desktop */}
          {toc.length > 0 && (
            <aside
              aria-label="Table of contents"
              className="lg:col-span-4 lg:sticky lg:top-[112px] rounded-[20px] bg-page p-6 space-y-4"
            >
              <p className="text-[16px] font-semibold text-ink">
                In this article
              </p>
              <nav>
                <ul className="space-y-2.5 text-[15px]">
                  {toc.map((item) => (
                    <li
                      key={item.id}
                      className={item.level === 3 ? "pl-4" : ""}
                    >
                      <a
                        href={`#${item.id}`}
                        className="text-muted hover:text-green interactive-color block leading-[1.4]"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          )}

          {/* Article body with comfortable reading width */}
          <div
            className={`${
              toc.length > 0 ? "lg:col-span-8" : "lg:col-span-10"
            } max-w-[68ch]`}
          >
            <MdxContent source={post.body} />

            {/* Share links */}
            <div className="mt-10 pt-8 space-y-3">
              <p className="text-[16px] font-semibold text-ink">
                Share this article
              </p>
              <ShareButtons url={canonicalUrl} title={post.title} />
            </div>
          </div>
        </div>
      </article>

      {/* Author box with trust line */}
      <section className="bg-mint text-ink tile-sm flex flex-col sm:flex-row sm:items-center gap-6">
        <div className="relative w-[84px] h-[84px] rounded-[20px] bg-tile overflow-hidden shrink-0">
          <Image
            src={profile.photo}
            alt={profile.photoAlt}
            fill
            sizes="84px"
            className="object-cover object-top"
          />
        </div>
        <div className="space-y-2">
          <p className="text-tile-title text-ink">{profile.name}</p>
          <p className="text-[16px] text-muted max-w-[620px]">
            WordPress developer and Elementor expert working with small
            businesses, coaches, authors and online stores worldwide since{" "}
            {profile.freelancingSince}.
          </p>
          <TrustLine />
        </div>
      </section>

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <section aria-labelledby="related-posts-heading" className="space-y-[20px] pt-6">
          <h2 id="related-posts-heading" className="text-h2 text-ink">
            More articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
            {relatedPosts.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="bg-tile tile-sm tile-link flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <p className="text-[15px] text-muted">
                    {formatPostDate(item.date)} · {item.readingTimeMinutes} min
                    read
                  </p>
                  <h3 className="text-tile-title text-ink">{item.title}</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[16px] font-medium text-green">
                  <span>Read article</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
    </>
  );
}
