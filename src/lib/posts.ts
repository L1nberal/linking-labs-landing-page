import { EN_POSTS } from "@/content/posts.en";
import { VI_POSTS } from "@/content/posts.vi";
import type { Lang } from "./i18n";

export type PostText = {
  slug: string;
  title: string;
  description: string;
  topic: string;
  date: string;
  body: string;
};
export type Post = PostText & { lang: Lang };

/** Newest first; articles from the same day keep the order of their file. */
const prepare = (lang: Lang, posts: PostText[]): Post[] =>
  posts.map((post) => ({ ...post, lang })).sort((a, b) => b.date.localeCompare(a.date));

export const POSTS: Record<Lang, Post[]> = { vi: prepare("vi", VI_POSTS), en: prepare("en", EN_POSTS) };

export const postPath = ({ lang, slug }: Post) => `${lang === "en" ? "/en" : ""}/blog/${slug}`;

export function getPost(lang: Lang, slug: string) {
  return POSTS[lang].find((post) => post.slug === slug);
}
