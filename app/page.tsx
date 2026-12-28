import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeMotionProvider } from "@/components/sections/HomeMotionContext";
import { HomeWorkStrip } from "@/components/sections/HomeWorkStrip";
import { HomeServices } from "@/components/sections/HomeServices";
import { HomeReviewStrip } from "@/components/sections/HomeReviewStrip";
import { HomeLatestPosts } from "@/components/sections/HomeLatestPosts";
import { JsonLd } from "@/components/ui/JsonLd";
import { getHomeReviews, getPosts, getProjects, profile } from "@/lib/content";
import {
  absoluteUrl,
  buildPersonJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: profile.copy.siteTitle,
  description: profile.copy.siteDescription,
  alternates: {
    canonical: absoluteUrl("/"),
  },
};

export default function HomePage() {
  const projects = getProjects();
  const reviews = getHomeReviews();
  const posts = getPosts();

  return (
    <>
      <JsonLd data={[buildPersonJsonLd(), buildWebSiteJsonLd()]} />
      <HomeMotionProvider>
        <HomeHero />
        <HomeWorkStrip projects={projects} />
        <HomeServices />
        <HomeReviewStrip reviews={reviews} />
        <HomeLatestPosts posts={posts} />
      </HomeMotionProvider>
    </>
  );
}
