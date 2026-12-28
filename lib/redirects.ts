import type { Redirect } from "next/dist/lib/load-custom-routes";

/**
 * Permanent redirects from the old WordPress site.
 * Add new redirects here — next.config.ts reads directly from this list.
 */
export const permanentRedirects: Redirect[] = [
  {
    source: "/how-to-fix-error-establishing-a-database-connection-in-wordpress",
    destination:
      "/blog/how-to-fix-error-establishing-a-database-connection-in-wordpress",
    permanent: true,
  },
  {
    source: "/500-internal-server-error-in-wordpress",
    destination: "/blog/500-internal-server-error-in-wordpress",
    permanent: true,
  },
  {
    source: "/wordpress-white-screen-of-death-causes-and-how-to-fix-it",
    destination:
      "/blog/wordpress-white-screen-of-death-causes-and-how-to-fix-it",
    permanent: true,
  },
  {
    source: "/how-to",
    destination: "/blog",
    permanent: true,
  },
  {
    source: "/my-template",
    destination: "/portfolio",
    permanent: true,
  },
];
