import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/i18n";
import { getPost, postPath, POSTS } from "@/lib/posts";
import { PostView } from "@/views/PostView";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.en.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost("en", (await params).slug);
  return post ? pageMeta("en", postPath(post), post.title, post.description, post.date) : {};
}

export default async function PostPage({ params }: Props) {
  const post = getPost("en", (await params).slug);
  if (!post) notFound();
  return <PostView post={post} />;
}
