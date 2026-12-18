import type { MetadataRoute } from "next";
import { POSTS } from "@/content/posts";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/blog/", "/privacy/", "/delete-account/"].map((p) => ({ url: `${SITE_URL}${p}`, lastModified: new Date() }));
  const posts = POSTS.map((post) => ({ url: `${SITE_URL}/blog/${post.slug}/`, lastModified: new Date(post.updated ?? post.date) }));
  return [...pages, ...posts];
}
