import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { homeContent } from "@/content/home";
import type { Post } from "@/lib/content";

interface HomeLatestPostsProps {
  posts: Post[];
}

function formatDate(dateString: string): string {
  const date = new Date(`${dateString}T00:00:00`);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function HomeLatestPosts({ posts }: HomeLatestPostsProps) {
  // Rule 0.2: Never show an empty section on the live page — hide until posts are published.
  if (posts.length === 0) return null;

  const latestThree = posts.slice(0, 3);

  return (
    <section aria-labelledby="home-posts-heading" className="space-y-[24px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="home-posts-heading" className="text-h2 text-ink">
          {homeContent.sections.posts.heading}
        </h2>

        <Link
          href="/blog"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] bg-tile text-ink text-menu hover:bg-green hover:text-tile interactive-color"
        >
          <span>{homeContent.sections.posts.ctaLabel}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
        {latestThree.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="bg-tile tile-sm tile-link flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <p className="text-[15px] text-muted">
                {formatDate(post.date)} · {post.readingTimeMinutes} min read
              </p>
              <h3 className="text-tile-title text-ink">{post.title}</h3>
            </div>

            <div className="flex items-center justify-between gap-2 text-[16px] font-medium text-green">
              <span>Read article</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
