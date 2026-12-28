import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Redirect } from "next/dist/lib/load-custom-routes";

/**
 * Old WordPress post URLs. They go to the post once it has `published: true`.
 * Until then they go to /blog with a temporary redirect, so nobody hits a 404
 * and search engines do not store the wrong address.
 */
const oldPostSlugs = [
  "how-to-fix-error-establishing-a-database-connection-in-wordpress",
  "500-internal-server-error-in-wordpress",
  "wordpress-white-screen-of-death-causes-and-how-to-fix-it",
];

function isPublished(slug: string): boolean {
  const file = path.join(process.cwd(), "content", "posts", `${slug}.mdx`);
  return (
    fs.existsSync(file) &&
    matter(fs.readFileSync(file, "utf8")).data.published === true
  );
}

/** All redirects from the old site. Add new ones here. */
export const siteRedirects: Redirect[] = [
  ...oldPostSlugs.map((slug) => {
    const published = isPublished(slug);
    return {
      source: `/${slug}`,
      destination: published ? `/blog/${slug}` : "/blog",
      permanent: published,
    };
  }),
  { source: "/how-to", destination: "/blog", permanent: true },
  { source: "/my-template", destination: "/portfolio", permanent: true },
];
