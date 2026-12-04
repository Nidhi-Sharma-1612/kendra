import "server-only";

import { cache } from "react";
import { cmsFetch } from "@/lib/cms";

// Admin-authored Smoky Mountain Guide posts. See lib/guide.ts for the merge
// with the static starter set in data/guide.ts (the fallback used until
// Kendra has written real posts, or if the admin panel is unreachable).
export type CmsBlogPostSummary = {
  slug: string;
  title: string;
  excerpt: string | null;
  coverImage: string | null;
  category: string | null;
  cabins: string[];
  publishedAt: string | null;
};

export type CmsBlogPost = CmsBlogPostSummary & {
  body: string;
  heroImage: string | null;
};

export const getCmsPosts = cache(async (): Promise<CmsBlogPostSummary[]> => {
  const data = await cmsFetch<{ posts: CmsBlogPostSummary[] }>("/blog");
  return data?.posts ?? [];
});

export const getCmsPost = cache(async (slug: string): Promise<CmsBlogPost | null> => {
  const data = await cmsFetch<{ post: CmsBlogPost | null }>(`/blog/${encodeURIComponent(slug)}`);
  return data?.post ?? null;
});
