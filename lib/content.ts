import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  postFrontmatterSchema,
  projectFrontmatterSchema,
  type PostFrontmatter,
  type ProjectFrontmatter,
} from "@/lib/validation";
import { profile } from "@/content/profile";
import { services, homeServices } from "@/content/services";
import { reviews } from "@/content/reviews";
import { homeContent } from "@/content/home";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");
const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const PUBLIC_PROJECTS_DIR = path.join(process.cwd(), "public", "projects");

export interface ProjectMedia {
  cover: string | null;
  full: string | null;
  mobile: string | null;
  before: string | null;
}

export interface Project extends ProjectFrontmatter {
  body: string;
  media: ProjectMedia;
}

export interface Post extends PostFrontmatter {
  body: string;
  readingTimeMinutes: number;
}

function getOptionalProjectImage(slug: string, filename: string): string | null {
  const filePath = path.join(PUBLIC_PROJECTS_DIR, slug, filename);
  return fs.existsSync(filePath) ? `/projects/${slug}/${filename}` : null;
}

function getProjectMedia(slug: string): ProjectMedia {
  return {
    cover: getOptionalProjectImage(slug, "cover.jpg"),
    full: getOptionalProjectImage(slug, "full.jpg"),
    mobile: getOptionalProjectImage(slug, "mobile.jpg"),
    before: getOptionalProjectImage(slug, "before.jpg"),
  };
}

function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function getProjects(options?: { includeHidden?: boolean }): Project[] {
  if (!fs.existsSync(PROJECTS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".mdx"));

  const projects = files.map((file) => {
    const filePath = path.join(PROJECTS_DIR, file);
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);
    const parsed = projectFrontmatterSchema.parse(data);

    return {
      ...parsed,
      body: content.trim(),
      media: getProjectMedia(parsed.slug),
    };
  });

  return projects
    .filter((project) => (options?.includeHidden ? true : project.visible))
    .sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects({ includeHidden: false }).find(
    (project) => project.slug === slug
  );
}

export function getPosts(options?: { includeUnpublished?: boolean }): Post[] {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx"));

  const posts = files.map((file) => {
    const filePath = path.join(POSTS_DIR, file);
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);
    const parsed = postFrontmatterSchema.parse(data);

    return {
      ...parsed,
      body: content.trim(),
      readingTimeMinutes: estimateReadingTime(content),
    };
  });

  return posts
    .filter((post) => (options?.includeUnpublished ? true : post.published))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | undefined {
  return getPosts({ includeUnpublished: false }).find(
    (post) => post.slug === slug
  );
}

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getHomeReviews() {
  return reviews.filter((review) => review.featuredOnHome);
}

export function getVisibleExperience() {
  return profile.experience.filter((item) => item.visible);
}

/** Leaves the blog out of menus until at least one post is published. */
export function hideEmptyBlog<T extends { href: string }>(links: T[]): T[] {
  return getPosts().length > 0
    ? links
    : links.filter((link) => link.href !== "/blog");
}

export { profile, services, homeServices, reviews, homeContent };
