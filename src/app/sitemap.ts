import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/posts";
import { PRIVACY_UPDATED, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const newest = POSTS[0].date;
  return [
    { url: SITE_URL, lastModified: newest },
    { url: `${SITE_URL}/blog`, lastModified: newest },
    ...POSTS.map((post) => ({ url: `${SITE_URL}/blog/${post.slug}`, lastModified: post.date })),
    { url: `${SITE_URL}/about` },
    { url: `${SITE_URL}/contact` },
    { url: `${SITE_URL}/privacy`, lastModified: PRIVACY_UPDATED },
  ];
}
