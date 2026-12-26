import { PostList } from "@/components/PostList";
import type { Lang } from "@/lib/i18n";
import { POSTS } from "@/lib/posts";

const TEXT = {
  vi: { title: "Bài viết", lead: "Chuyện làm thiệp cưới và chuyện học ngoại ngữ, viết để đọc xong là làm theo được." },
  en: { title: "Articles", lead: "Wedding invitations and language learning, in steps you can follow right after reading." },
};

export function BlogView({ lang }: { lang: Lang }) {
  return (
    <>
      <div className="band intro">
        <div className="in">
          <h1>{TEXT[lang].title}</h1>
          <p className="lead">{TEXT[lang].lead}</p>
        </div>
      </div>
      <div className="band">
        <div className="in"><PostList posts={POSTS[lang]} heading="h2" /></div>
      </div>
    </>
  );
}
