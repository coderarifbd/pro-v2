import Link from "next/link";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { homeContent } from "@/content/home";
import { profile } from "@/content/profile";
import type { Review } from "@/lib/validation";

interface HomeReviewStripProps {
  reviews: Review[];
}

function ReviewCard({ review }: { review: Review }) {
  const metaParts: string[] = [];
  if (review.country) metaParts.push(review.country);
  if (review.repeatClient) metaParts.push("Repeat client");

  return (
    <article className="w-[310px] sm:w-[400px] shrink-0 bg-tile tile-sm flex flex-col justify-between gap-6">
      <div className="space-y-4">
        <div
          className="flex items-center gap-1"
          role="img"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {Array.from({ length: review.rating }).map((_, idx) => (
            <Star
              key={idx}
              className="w-4 h-4 fill-green text-green"
              aria-hidden="true"
            />
          ))}
        </div>

        <blockquote className="text-body text-ink">
          “{review.text}”
        </blockquote>
      </div>

      <footer className="space-y-0.5">
        <p className="text-[16px] font-semibold text-ink">{review.client}</p>
        {metaParts.length > 0 && (
          <p className="text-[15px] text-muted">{metaParts.join(" · ")}</p>
        )}
      </footer>
    </article>
  );
}

export function HomeReviewStrip({ reviews }: HomeReviewStripProps) {
  if (reviews.length === 0) return null;

  return (
    <section aria-labelledby="home-reviews-heading" className="space-y-[24px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="home-reviews-heading" className="text-h2 text-ink">
          {homeContent.sections.reviews.heading}
        </h2>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/reviews"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] bg-tile text-ink text-menu hover:bg-mint interactive-color"
          >
            <span>More reviews</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
          <a
            href={profile.fiverr.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] bg-green text-tile text-menu hover:bg-ink interactive-color"
          >
            <span>{homeContent.sections.reviews.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="marquee-viewport">
        <div className="marquee-track marquee-right">
          {/* Primary review group */}
          <div className="marquee-group">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          {/* Seamless duplicate group — aria-hidden and non-focusable */}
          <div className="marquee-group marquee-clone" aria-hidden="true">
            {reviews.map((review) => (
              <ReviewCard key={`clone-${review.id}`} review={review} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
