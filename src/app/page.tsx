import type { Metadata } from "next";
import Link from "next/link";
import { HeroArt } from "@/components/HeroArt";
import { PostList } from "@/components/PostList";
import { POSTS } from "@/lib/posts";
import { POLYGLOT_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, WEDLY_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { url: "/", type: "website", locale: "vi_VN", siteName: SITE_NAME } };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/icon.svg` },
    { "@type": "WebSite", name: SITE_NAME, url: SITE_URL, description: SITE_DESCRIPTION, inLanguage: "vi", publisher: { "@id": `${SITE_URL}/#org` } },
  ],
};

export default function HomePage() {
  // One article per topic first, so both apps' readers find something.
  const featured = [POSTS[0], ...POSTS.filter((p) => p.topic !== POSTS[0].topic).slice(0, 1), POSTS[1]];
  return (
    <>
      <section className="hero">
        <div className="in">
          <div>
            <h1>Ứng dụng web nhỏ cho những việc có thật</h1>
            <p>
              Linking Labs làm Wedly để bạn tự tạo thiệp cưới online, và Polyglot để bạn học từ vựng từ chính bài
              mình đọc. Cả hai chạy ngay trên trình duyệt.
            </p>
            <div className="acts">
              <a className="btn" href={WEDLY_URL}>Tạo thiệp cưới</a>
              <a className="btn alt" href={POLYGLOT_URL}>Học từ vựng</a>
            </div>
          </div>
          <HeroArt />
        </div>
      </section>

      <div className="apps">
        <section className="app w">
          <h2>Wedly: thiệp cưới online</h2>
          <p>Chọn mẫu, điền tên và ngày cưới, rồi gửi cho khách bằng một đường link.</p>
          <ul>
            <li>Mẫu tối giản, hoa lá, sang trọng và truyền thống Việt</li>
            <li>Xem trước ngay khi sửa tên, ảnh, màu và phông chữ</li>
            <li>Khách mở link hoặc quét mã QR, không cần đăng nhập</li>
            <li>Tải ảnh PNG về để in</li>
          </ul>
          <a className="btn" href={WEDLY_URL}>Mở Wedly</a>
        </section>
        <section className="app p">
          <h2>Polyglot: từ vựng theo ngữ cảnh</h2>
          <p>Dán một đoạn văn hoặc link YouTube, rồi giữ lại những từ đáng nhớ.</p>
          <ul>
            <li>Dành cho người học tiếng Anh hoặc tiếng Trung</li>
            <li>Nghĩa của từ trong đúng câu bạn đang đọc</li>
            <li>Từ đã lưu trở thành thẻ ghi nhớ</li>
            <li>Lịch ôn theo cách lặp lại ngắt quãng</li>
          </ul>
          <a className="btn" href={POLYGLOT_URL}>Mở Polyglot</a>
        </section>
      </div>

      <section className="band">
        <div className="in">
          <div className="head">
            <h2>Bài viết mới</h2>
            <Link href="/blog">Xem tất cả bài viết</Link>
          </div>
          <PostList posts={featured} heading="h3" />
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
