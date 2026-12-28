import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeMotionProvider } from "@/components/sections/HomeMotionContext";
import { HomeWorkStrip } from "@/components/sections/HomeWorkStrip";
import { HomeServices } from "@/components/sections/HomeServices";
import { HomeProcess } from "@/components/sections/HomeProcess";
import { HomeSpotlight } from "@/components/sections/HomeSpotlight";
import { HomeFaq } from "@/components/sections/HomeFaq";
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
        <HomeSpotlight projects={projects} />
        <HomeProcess />
        <HomeReviewStrip reviews={reviews} />
        <HomeFaq />
        <HomeLatestPosts posts={posts} />
      </HomeMotionProvider>
    </>
  );
}
