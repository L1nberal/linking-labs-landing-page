import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Charms } from "@/components/Charms";
import { ContactEmail } from "@/components/ContactEmail";
import { POSTS } from "@/lib/posts";
import { OFFICE_TOOLS_URL, POLYGLOT_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, WEDLY_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { url: "/", type: "website", locale: "vi_VN", siteName: SITE_NAME } };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/apple-icon.png` },
    { "@type": "WebSite", name: SITE_NAME, url: SITE_URL, description: SITE_DESCRIPTION, inLanguage: "vi", publisher: { "@id": `${SITE_URL}/#org` } },
  ],
};

/** Artwork copied from Wedly's own templates; the names are samples. */
const CARDS = [
  { art: "dong-ho", slug: "tranh-dong-ho", name: "Tranh Đông Hồ", couple: ["Văn Tí", "Thị Sửu"], color: "#A8322D" },
  { art: "mai-vang", slug: "mai-vang-don-xuan", name: "Mai Vàng Đón Xuân", couple: ["Hoàng Nam", "Ngọc Mai"], color: "#F6C945" },
  { art: "non-la", slug: "non-la-ao-dai", name: "Nón Lá Áo Dài", couple: ["Minh Quân", "Thu Hà"], color: "#2F4A3A" },
  { art: "phuong-do", slug: "phuong-do-hoc-tro", name: "Phượng Đỏ Học Trò", couple: ["Đức Huy", "Lan Anh"], color: "#C0392B" },
];

const TOOLS = [
  { from: "PDF", to: "Word", path: "chuyen-pdf-sang-word" },
  { from: "Word", to: "PDF", path: "chuyen-word-sang-pdf" },
  { from: "Markdown", to: "Word", path: "chuyen-markdown-sang-word" },
  { from: "Word", to: "Markdown", path: "chuyen-word-sang-markdown" },
  { from: "Link, Wi-Fi, danh thiếp", to: "mã QR", path: "tao-ma-qr" },
  { from: "Ảnh chụp", to: "ảnh tách nền", path: "tach-nen-anh" },
];

export default function HomePage() {
  return (
    <>
      <section className="hello">
        <Charms />
        <div className="in">
          <h1>Mấy trang web nhỏ, dùng được việc.</h1>
          <p>
            Cưới thì cần <a href="#wedly">thiệp</a>, đọc tiếng Anh thì vướng <a href="#polyglot">từ mới</a>, đi làm thì
            gặp <a href="#office-tools">file PDF</a>. Mỗi thứ tụi mình làm một trang riêng. Còn{" "}
            <a href="#ez-sport">game đánh cầu</a> thì làm vì thích.
          </p>
        </div>
      </section>

      <section id="wedly" className="app">
        <div className="in">
          <header>
            <h2>Wedly</h2>
            <p>
              Làm thiệp cưới rồi gửi bằng link. Khách bấm vào là thấy ngày giờ, bản đồ, đếm ngược. Muốn in thì tải ảnh
              về.
            </p>
            <a href={WEDLY_URL}>Vào Wedly làm thiệp</a>
          </header>
          <ul className="cards">
            {CARDS.map((card) => (
              <li key={card.art}>
                <a href={`${WEDLY_URL}/mau-thiep-cuoi/${card.slug}`}>
                  <span className="card" style={{ backgroundImage: `url(/wedly/${card.art}.svg)`, color: card.color }}>
                    {card.couple[0]} <i>và</i> {card.couple[1]}
                  </span>
                  {card.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="polyglot" className="app">
        <div className="in split">
          <header>
            <h2>Polyglot</h2>
            <p>
              Dán một đoạn tiếng Anh hoặc tiếng Trung đang đọc dở, hay link YouTube. Bấm vào từ nào thì xem nghĩa của từ
              đó trong đúng câu ấy. Lưu lại thì vài hôm sau Polyglot hỏi bài.
            </p>
            <a href={POLYGLOT_URL}>Vào Polyglot học từ</a>
          </header>
          <figure>
            <Image src="/polyglot.webp" alt="Đoạn tiếng Trung trong Polyglot, từ 散步 được chọn và hiện nghĩa là đi dạo" width={560} height={540} quality={90} sizes="380px" />
          </figure>
        </div>
      </section>

      <section id="office-tools" className="app">
        <div className="in split">
          <header>
            <h2>Office Tools</h2>
            <p>Đổi file, tạo mã QR, tách nền ảnh. Không bắt đăng ký, không đóng dấu lên file. Đổi xong là file bị xóa.</p>
            <a href={OFFICE_TOOLS_URL}>Xem tất cả công cụ</a>
          </header>
          <ul className="tools">
            {TOOLS.map((tool) => (
              <li key={tool.path}>
                <a href={`${OFFICE_TOOLS_URL}/${tool.path}`}>
                  {tool.from} <span aria-label="sang">→</span> {tool.to}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="ez-sport" className="app">
        <div className="in">
          <header>
            <h2>EZ Sport <small>sắp ra mắt</small></h2>
            <p>
              Game 3D chơi trên trình duyệt, đặt ở Đà Nẵng. Có cầu lông, bóng bàn, pickleball, có Cầu Rồng và cả xe cá
              viên chiên. Cầu lông sẽ mở trước.
            </p>
          </header>
          <div className="shots">
            <figure>
              <Image src="/ez-sport/match.webp" alt="Trận cầu lông đánh đơn với máy trong nhà thi đấu, ngoài cửa kính là Cầu Rồng" width={1440} height={780} quality={90} sizes="(max-width: 760px) 95vw, 730px" />
              <figcaption>Đánh đơn với máy</figcaption>
            </figure>
            <figure>
              <Image src="/ez-sport/character.webp" alt="Màn hình chọn kiểu tóc và nón cho nhân vật, nhân vật đang đội nón lá" width={1440} height={744} quality={90} sizes="(max-width: 760px) 95vw, 450px" />
              <figcaption>Chọn kiểu tóc, hoặc đội nón lá</figcaption>
            </figure>
            <figure>
              <Image src="/ez-sport/campus.webp" alt="Khuôn viên có đài phun nước, xe cá viên chiên và xe trà tắc" width={1440} height={744} quality={90} sizes="(max-width: 760px) 95vw, 450px" />
              <figcaption>Xe cá viên chiên và trà tắc trong khuôn viên</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="app articles">
        <div className="in split">
          <header>
            <h2>Bài viết</h2>
            <p>Mấy điều nên biết khi làm thiệp cưới và khi học ngoại ngữ.</p>
          </header>
          <ul className="tools titles">
            {POSTS.map((post) => (
              <li key={post.slug}><Link href={`/blog/${post.slug}`}>{post.title}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="app last">
        <div className="in">
          <p>Gặp lỗi, muốn góp ý, hay có việc gì cứ phải làm tay mãi? Viết cho tụi mình: <ContactEmail /></p>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
