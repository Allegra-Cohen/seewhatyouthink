import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

// Built once into out/sitemap.xml (required for `output: "export"`).
export const dynamic = "force-static";

/** Every page search engines should know about. New posts are picked up automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/writing", "/about"].map((p) => ({
    url: `${SITE_URL}${p}`,
  }));
  const posts = getAllPosts().map((post) => ({
    url: `${SITE_URL}/posts/${post.slug}`,
    lastModified: post.date || undefined,
  }));
  // The field guide is not here any more: it has its own site and its own sitemap
  // (fieldguidetothinking.com, since 2026-12-01). Its old addresses here only redirect.
  return [...pages, ...posts];
}
