import { format, parseISO } from "date-fns";
import { posts, type GuidePost } from "@/data/guide";
import { getCmsPost, getCmsPosts, type CmsBlogPost, type CmsBlogPostSummary } from "@/lib/blog-cms";

function fromCms(p: CmsBlogPostSummary | CmsBlogPost): GuidePost {
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt ?? "",
    category: p.category ?? "Guide",
    date: p.publishedAt ? p.publishedAt.slice(0, 10) : new Date().toISOString().slice(0, 10),
    image: { src: p.coverImage || "/images/property/01.jpg", alt: p.title },
    cabins: p.cabins.length ? p.cabins : undefined,
    body: "body" in p ? p.body : "",
  };
}

/**
 * Admin-authored posts, newest first — so Kendra can write and edit the
 * guide herself. Falls back to the starter set in data/guide.ts when the
 * admin panel has no posts published yet (or is unreachable).
 */
export async function allPosts(): Promise<GuidePost[]> {
  const cms = await getCmsPosts();
  const list = cms.length > 0 ? cms.map(fromCms) : posts;
  return [...list].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string): Promise<GuidePost | undefined> {
  const cms = await getCmsPost(slug);
  if (cms) return fromCms(cms);
  // Only fall back to the static list while the admin has no posts at all —
  // once real posts exist there, a missing slug is a real 404, not an outage.
  const cmsPosts = await getCmsPosts();
  if (cmsPosts.length === 0) return posts.find((p) => p.slug === slug);
  return undefined;
}

export const formatPostDate = (date: string) => format(parseISO(date), "MMMM d, yyyy");

/** Section headings double as the table of contents; ids come from their text. */
export const headingId = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** `## ` headings, in order, for the "In this guide" index. */
export const extractHeadings = (markdown: string) => Array.from(markdown.matchAll(/^##\s+(.+)$/gm)).map((m) => m[1].trim());

/** About 200 words a minute, at least 1. */
export const readMinutes = (markdown: string) => Math.max(1, Math.round(markdown.trim().split(/\s+/).length / 200));

/** Other posts, same category first. */
export async function relatedPosts(post: GuidePost, count = 2) {
  const others = (await allPosts()).filter((p) => p.slug !== post.slug);
  return [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, count);
}
