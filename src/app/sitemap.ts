import type { MetadataRoute } from "next";
import { languages, PAGES } from "@/lib/i18n";
import { postPath, POSTS } from "@/lib/posts";
import { PRIVACY_UPDATED, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = [...POSTS.vi, ...POSTS.en];
  const dates = new Map(posts.map((post) => [postPath(post), post.date]));
  const newest = posts.map((post) => post.date).sort().at(-1)!;
  for (const path of ["/", "/en", "/blog", "/en/blog"]) dates.set(path, newest);
  for (const path of ["/privacy", "/en/privacy"]) dates.set(path, PRIVACY_UPDATED);
  return PAGES.flatMap((page) =>
    [page.vi, page.en].map((path) => ({
      url: SITE_URL + path,
      lastModified: dates.get(path),
      alternates: { languages: languages(page, SITE_URL) },
    })),
  );
}
