import Link from "next/link";
import { formatDate } from "@/lib/site";
import type { Post } from "@/lib/posts";

export function PostList({ posts, heading: Heading }: { posts: Post[]; heading: "h2" | "h3" }) {
  return (
    <ul className="posts">
      {posts.map((post) => (
        <li key={post.slug}>
          <div>
            <Heading><Link href={`/blog/${post.slug}`}>{post.title}</Link></Heading>
            <p className="meta">{post.topic}, <time dateTime={post.date}>{formatDate(post.date)}</time></p>
          </div>
          <p>{post.description}</p>
        </li>
      ))}
    </ul>
  );
}
