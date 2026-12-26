import type { Metadata } from "next";
import { PostList } from "@/components/PostList";
import { POSTS } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Bài viết về đám cưới và học ngoại ngữ",
  description: "Hướng dẫn thực tế của Linking Labs: viết và gửi thiệp cưới, học từ vựng theo ngữ cảnh, ôn bằng lặp lại ngắt quãng.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <div className="band intro">
        <div className="in">
          <h1>Bài viết</h1>
          <p className="lead">Chuyện làm thiệp cưới và chuyện học ngoại ngữ, viết để đọc xong là làm theo được.</p>
        </div>
      </div>
      <div className="band">
        <div className="in"><PostList posts={POSTS} heading="h2" /></div>
      </div>
    </>
  );
}
