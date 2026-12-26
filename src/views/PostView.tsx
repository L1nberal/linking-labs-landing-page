import { PostList } from "@/components/PostList";
import { type Post, postPath, POSTS } from "@/lib/posts";
import { Prose } from "@/lib/prose";
import { formatDate, SITE_NAME, SITE_URL } from "@/lib/site";

export function PostView({ post }: { post: Post }) {
  const related = POSTS[post.lang].filter((p) => p.slug !== post.slug && p.topic === post.topic);
  const org = { "@type": "Organization", name: SITE_NAME, url: SITE_URL };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    inLanguage: post.lang,
    mainEntityOfPage: SITE_URL + postPath(post),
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
            <p className="lead meta">{SITE_NAME}, <time dateTime={post.date}>{formatDate(post.date, post.lang)}</time></p>
          </div>
        </header>
        <div className="band">
          <div className="in"><div className="prose"><Prose text={post.body} /></div></div>
        </div>
      </article>
      <aside className="band" aria-labelledby="related">
        <div className="in">
          <div className="head"><h2 id="related">{post.lang === "vi" ? "Đọc tiếp" : "Read next"}</h2></div>
          <PostList posts={related} heading="h3" />
        </div>
      </aside>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
