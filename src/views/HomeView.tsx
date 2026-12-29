import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Charms } from "@/components/Charms";
import { ContactEmail } from "@/components/ContactEmail";
import { homeUrl, type Lang } from "@/lib/i18n";
import { postPath, POSTS } from "@/lib/posts";
import {
  EZ_SPORT_URL, OFFICE_TOOLS_EN_URL, OFFICE_TOOLS_URL, POLYGLOT_EN_URL, POLYGLOT_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, WEDLY_URL,
} from "@/lib/site";

const jsonLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/apple-icon.png` },
    { "@type": "WebSite", name: SITE_NAME, url: homeUrl(lang), description: SITE_DESCRIPTION[lang], inLanguage: lang, publisher: { "@id": `${SITE_URL}/#org` } },
  ],
});

/** Artwork copied from Wedly's own templates; the names are samples. */
const CARDS = [
  { art: "dong-ho", slug: "tranh-dong-ho", vi: "Tranh Đông Hồ", en: "Đông Hồ folk print", couple: ["Văn Tí", "Thị Sửu"], color: "#A8322D" },
  { art: "mai-vang", slug: "mai-vang-don-xuan", vi: "Mai Vàng Đón Xuân", en: "Yellow apricot blossom", couple: ["Hoàng Nam", "Ngọc Mai"], color: "#F6C945" },
  { art: "non-la", slug: "non-la-ao-dai", vi: "Nón Lá Áo Dài", en: "Conical hat and áo dài", couple: ["Minh Quân", "Thu Hà"], color: "#2F4A3A" },
  { art: "phuong-do", slug: "phuong-do-hoc-tro", vi: "Phượng Đỏ Học Trò", en: "Red flame tree", couple: ["Đức Huy", "Lan Anh"], color: "#C0392B" },
];

type Text = {
  title: string;
  hello: ReactNode;
  to: string;
  polyglot: { text: string; url: string; link: string; alt: string };
  tools: { text: string; url: string; link: string; list: { from: string; to: string; path: string }[] };
  sport: { text: string; link: string; match: [string, string]; character: [string, string]; campus: [string, string] };
  wedly: { text: string; url: string; link: string; and: string };
  articles: { title: string; text: string };
  last: string;
};

const TEXT: Record<Lang, Text> = {
  vi: {
    title: "Mấy trang web nhỏ, dùng được việc.",
    hello: (
      <>
        Đọc tiếng Anh thì vướng <a href="#polyglot">từ mới</a>, đi làm thì gặp <a href="#office-tools">file PDF</a>, cưới
        thì cần <a href="#wedly">thiệp</a>. Mỗi thứ tụi mình làm một trang riêng. Còn <a href="#ez-sport">game đánh cầu</a>{" "}
        thì làm vì thích.
      </>
    ),
    to: "sang",
    polyglot: {
      text: "Học từ vựng ngay trong bài mình đọc. Dán một đoạn tiếng Anh hoặc tiếng Trung, hay link YouTube, rồi bấm vào từ nào thì xem nghĩa của từ đó trong đúng câu ấy. Lưu lại thì vài hôm sau Polyglot hỏi bài.",
      url: POLYGLOT_URL,
      link: "Vào Polyglot học từ",
      alt: "Đoạn tiếng Trung trong Polyglot, từ 散步 được chọn và hiện nghĩa tiếng Anh là “to take a walk”",
    },
    tools: {
      text: "Chuyển PDF sang Word, Word sang PDF, tạo mã QR, tách nền ảnh. Không bắt đăng ký, không đóng dấu lên file. Đổi xong là file bị xóa.",
      url: OFFICE_TOOLS_URL,
      link: "Xem tất cả công cụ",
      list: [
        { from: "PDF", to: "Word", path: "chuyen-pdf-sang-word" },
        { from: "Word", to: "PDF", path: "chuyen-word-sang-pdf" },
        { from: "Markdown", to: "Word", path: "chuyen-markdown-sang-word" },
        { from: "Word", to: "Markdown", path: "chuyen-word-sang-markdown" },
        { from: "Link, Wi-Fi, danh thiếp", to: "mã QR", path: "tao-ma-qr" },
        { from: "Ảnh chụp", to: "ảnh tách nền", path: "tach-nen-anh" },
      ],
    },
    sport: {
      text: "Game 3D chơi ngay trên trình duyệt, đặt ở Đà Nẵng, có Cầu Rồng và cả xe cá viên chiên. Cầu lông đã mở, đánh đơn hay đánh đôi với máy đều được. Bóng bàn và pickleball mở sau.",
      link: "Vào EZ Sport đánh cầu",
      match: ["Trận cầu lông đánh đơn với máy trong nhà thi đấu, ngoài cửa kính là Cầu Rồng", "Đánh đơn với máy"],
      character: ["Màn hình chọn kiểu tóc và nón cho nhân vật, nhân vật đang đội nón lá", "Chọn kiểu tóc, hoặc đội nón lá"],
      campus: ["Khuôn viên có đài phun nước, xe cá viên chiên và xe trà tắc", "Xe cá viên chiên và trà tắc trong khuôn viên"],
    },
    wedly: {
      text: "Làm thiệp cưới online rồi gửi bằng link. Khách bấm vào là thấy ngày giờ, bản đồ, đếm ngược. Muốn in thì tải ảnh về.",
      url: WEDLY_URL,
      link: "Vào Wedly làm thiệp",
      and: "và",
    },
    articles: { title: "Bài viết", text: "Mấy điều nên biết khi làm thiệp cưới và khi học ngoại ngữ." },
    last: "Gặp lỗi, muốn góp ý, hay có việc gì cứ phải làm tay mãi? Viết cho tụi mình:",
  },
  en: {
    title: "Small websites that get things done.",
    hello: (
      <>
        A <a href="#polyglot">new word</a> stops you mid-page, a <a href="#office-tools">PDF</a> won’t let you edit it, a
        wedding needs <a href="#wedly">invitations</a>. We built one site for each. The{" "}
        <a href="#ez-sport">badminton game</a> is just because we like it.
      </>
    ),
    to: "to",
    polyglot: {
      text: "Learn words in context, from what you already read. Paste a passage in Chinese or Vietnamese, or a YouTube link, then click any word to see what it means in that very sentence. Save it, and Polyglot quizzes you a few days later.",
      url: POLYGLOT_EN_URL,
      link: "Learn words with Polyglot",
      alt: "A Chinese passage in Polyglot with the word 散步 selected and its meaning shown: to take a walk",
    },
    tools: {
      text: "Free online tools to convert PDF and Word files, make QR codes and remove image backgrounds. No sign-up, no watermark. Your file is deleted once it’s converted.",
      url: OFFICE_TOOLS_EN_URL,
      link: "See all the tools",
      list: [
        { from: "PDF", to: "Word", path: "pdf-to-word" },
        { from: "Word", to: "PDF", path: "word-to-pdf" },
        { from: "Markdown", to: "Word", path: "markdown-to-word" },
        { from: "Word", to: "Markdown", path: "word-to-markdown" },
        { from: "Link, Wi-Fi, contact card", to: "QR code", path: "qr-code-generator" },
        { from: "Photo", to: "cut-out", path: "remove-background" },
      ],
    },
    sport: {
      text: "A 3D game you play in the browser, set in Đà Nẵng, Vietnam, Dragon Bridge and fish-ball cart included. Badminton is open: singles or doubles against the computer. Table tennis and pickleball come later. The game itself is in Vietnamese.",
      link: "Play badminton on EZ Sport",
      match: ["A singles badminton match against the computer in a sports hall, with the Dragon Bridge outside the windows", "Singles against the computer"],
      character: ["The screen for choosing a character’s hair and hat, with a conical hat on", "Pick a hairstyle, or wear a nón lá"],
      campus: ["The campus with a fountain, a fish-ball cart and a kumquat tea cart", "Fish balls and kumquat tea on campus"],
    },
    wedly: {
      text: "Make an online wedding invitation and send it as a link. Guests open it to find the date, a map and a countdown. Want it on paper? Download the image and print it.",
      url: `${WEDLY_URL}/en`,
      link: "Make an invitation on Wedly",
      and: "&",
    },
    articles: { title: "Articles", text: "Useful things to know about Vietnamese wedding invitations and learning a language." },
    last: "Found a bug, have an idea, or stuck doing some chore by hand? Write to us:",
  },
};

export function HomeView({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  return (
    <>
      <section className="hello">
        <Charms />
        <div className="in">
          <h1>{t.title}</h1>
          <p>{t.hello}</p>
        </div>
      </section>

      <section id="polyglot" className="app">
        <div className="in split">
          <header>
            <h2>Polyglot</h2>
            <p>{t.polyglot.text}</p>
            <a href={t.polyglot.url}>{t.polyglot.link}</a>
          </header>
          <figure>
            <Image src="/polyglot.webp" alt={t.polyglot.alt} width={560} height={540} quality={90} sizes="380px" />
          </figure>
        </div>
      </section>

      <section id="office-tools" className="app">
        <div className="in split">
          <header>
            <h2>Office Tools</h2>
            <p>{t.tools.text}</p>
            <a href={t.tools.url}>{t.tools.link}</a>
          </header>
          <ul className="tools">
            {t.tools.list.map((tool) => (
              <li key={tool.path}>
                <a href={`${t.tools.url}/${tool.path}`}>
                  {tool.from} <span aria-label={t.to}>→</span> {tool.to}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="ez-sport" className="app">
        <div className="in">
          <header>
            <h2>EZ Sport</h2>
            <p>{t.sport.text}</p>
            <a href={EZ_SPORT_URL} hrefLang="vi">{t.sport.link}</a>
          </header>
          <div className="shots">
            <figure>
              <Image src="/ez-sport/match.webp" alt={t.sport.match[0]} width={1440} height={780} quality={90} sizes="(max-width: 760px) 95vw, 730px" />
              <figcaption>{t.sport.match[1]}</figcaption>
            </figure>
            <figure>
              <Image src="/ez-sport/character.webp" alt={t.sport.character[0]} width={1440} height={744} quality={90} sizes="(max-width: 760px) 95vw, 450px" />
              <figcaption>{t.sport.character[1]}</figcaption>
            </figure>
            <figure>
              <Image src="/ez-sport/campus.webp" alt={t.sport.campus[0]} width={1440} height={744} quality={90} sizes="(max-width: 760px) 95vw, 450px" />
              <figcaption>{t.sport.campus[1]}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="wedly" className="app">
        <div className="in">
          <header>
            <h2>Wedly</h2>
            <p>{t.wedly.text}</p>
            <a href={t.wedly.url}>{t.wedly.link}</a>
          </header>
          <ul className="cards">
            {CARDS.map((card) => (
              <li key={card.art}>
                <a href={`${WEDLY_URL}/mau-thiep-cuoi/${card.slug}`} hrefLang="vi">
                  <span className="card" style={{ backgroundImage: `url(/wedly/${card.art}.svg)`, color: card.color }}>
                    {card.couple[0]} <i>{t.wedly.and}</i> {card.couple[1]}
                  </span>
                  {card[lang]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="app articles">
        <div className="in split">
          <header>
            <h2>{t.articles.title}</h2>
            <p>{t.articles.text}</p>
          </header>
          <ul className="tools titles">
            {POSTS[lang].map((post) => (
              <li key={post.slug}><Link href={postPath(post)}>{post.title}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="app last">
        <div className="in">
          <p>{t.last} <ContactEmail lang={lang} /></p>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)) }} />
    </>
  );
}
