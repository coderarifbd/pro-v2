import type { Metadata } from "next";
import { ArrowUpRight, Star } from "lucide-react";
import { profile, reviews } from "@/lib/content";
import { pagesContent } from "@/content/pages";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Reviews",
  description: pagesContent.reviews.intro,
  alternates: {
    canonical: absoluteUrl("/reviews"),
  },
};

export default function ReviewsPage() {
  const fiveStarPercent = Math.round(
    (profile.fiverr.fiveStarCount / profile.fiverr.reviewCount) * 100
  );

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Reviews", path: "/reviews" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <div className="space-y-[40px]">
      {/* Hero row: white heading tile + green 4.9 breakdown tile */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-[20px]">
        <div className="lg:col-span-7 bg-tile tile-lg flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <h1 className="text-h1 text-ink">{pagesContent.reviews.heading}</h1>
            <p className="text-intro text-muted max-w-[580px]">
              {pagesContent.reviews.intro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button
              href={profile.fiverr.url}
              external
              variant="primary"
              size="lg"
            >
              <span>{pagesContent.reviews.fiverrCta}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              {profile.copy.primaryCta}
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-green text-tile tile-lg flex flex-col justify-between gap-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="w-5 h-5 fill-tile text-tile" />
              ))}
            </div>
            <span className="text-[16px] font-medium text-mint">
              {profile.fiverr.level}
            </span>
          </div>

          <div className="space-y-2">
            <p className="text-[72px] sm:text-[84px] font-semibold leading-none tracking-[-0.04em] text-tile">
              {profile.fiverr.rating}
            </p>
            <p className="text-tile-title text-tile">
              {profile.fiverr.fiveStarCount} five-star of{" "}
              {profile.fiverr.reviewCount} reviews ({fiveStarPercent}%)
            </p>
            <p className="text-[15px] text-mint">
              Checked on Fiverr, {profile.fiverr.checkedDate}
            </p>
          </div>
        </div>
      </section>

      {/* Masonry grid of all reviews — static, not moving */}
      <section aria-label="Client reviews">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-[20px]">
          {reviews.map((review) => {
            const metaParts: string[] = [];
            if (review.country) metaParts.push(review.country);
            if (review.repeatClient) metaParts.push("Repeat client");

            return (
              <article
                key={review.id}
                className="break-inside-avoid mb-[20px] bg-tile tile-sm space-y-5"
              >
                <div
                  className="flex items-center gap-1"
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

                <footer className="space-y-0.5 pt-1">
                  <p className="text-[16px] font-semibold text-ink">
                    {review.client}
                  </p>
                  {metaParts.length > 0 && (
                    <p className="text-[15px] text-muted">
                      {metaParts.join(" · ")}
                    </p>
                  )}
                </footer>
              </article>
            );
          })}
        </div>
      </section>
    </div>
    </>
  );
}
