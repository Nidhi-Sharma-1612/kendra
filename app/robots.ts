import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { site } from "@/data/site";

/**
 * /robots.txt. On the real domain: allow everything except the API routes, and point to the
 * sitemap. Anywhere else (the temporary kendra.weblaucher.com, local previews): disallow all, so
 * search engines don't index a duplicate copy that goes away at launch.
 *
 * The private arrival guide is deliberately not named here (robots.txt is public, and listing it
 * would advertise the link); the page itself is noindex and not in the sitemap.
 */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = ((await headers()).get("host") ?? "").replace(/^www\./, "").split(":")[0];
  if (host !== new URL(site.url).hostname) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
