import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostList } from "@/components/PostList";
import { getPost, POSTS } from "@/lib/posts";
import { Prose } from "@/lib/prose";
import { formatDate, SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: { type: "article", locale: "vi_VN", siteName: SITE_NAME, url, publishedTime: post.date, images: ["/opengraph-image.png"] },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const related = POSTS.filter((p) => p.slug !== post.slug && p.topic === post.topic);
  const org = { "@type": "Organization", name: SITE_NAME, url: SITE_URL };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    inLanguage: "vi",
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    author: org,
    publisher: org,
  };
  return (
    <>
      <article>
        <header className="band intro">
          <div className="in">
            <h1>{post.title}</h1>
            <p className="lead">{post.description}</p>
            <p className="lead meta">{SITE_NAME}, <time dateTime={post.date}>{formatDate(post.date)}</time></p>
          </div>
        </header>
        <div className="band">
          <div className="in"><div className="prose"><Prose text={post.body} /></div></div>
        </div>
      </article>
      <aside className="band" aria-labelledby="related">
        <div className="in">
          <div className="head"><h2 id="related">Đọc tiếp</h2></div>
          <PostList posts={related} heading="h3" />
        </div>
      </aside>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
