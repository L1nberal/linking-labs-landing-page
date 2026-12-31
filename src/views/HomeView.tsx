import { Charms } from "@/components/Charms";
import { ContactEmail } from "@/components/ContactEmail";
import { homeUrl, type Lang } from "@/lib/i18n";
import { OFFICE_TOOLS_EN_URL, OFFICE_TOOLS_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const jsonLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/apple-icon.png` },
    { "@type": "WebSite", name: SITE_NAME, url: homeUrl(lang), description: SITE_DESCRIPTION[lang], inLanguage: lang, publisher: { "@id": `${SITE_URL}/#org` } },
  ],
});

const TEXT = {
  vi: {
    title: "Đổi file, tạo mã QR, tách nền ảnh. Mở web là dùng.",
    hello: "Office Tools gom mấy việc văn phòng hay gặp vào một chỗ. Miễn phí, không bắt đăng ký, không đóng dấu lên file.",
    text: "Chọn việc cần làm, đưa file lên rồi tải kết quả về. Đổi xong là file bị xóa.",
    url: OFFICE_TOOLS_URL,
    link: "Mở Office Tools",
    to: "sang",
    list: [
      { from: "PDF", to: "Word", path: "chuyen-pdf-sang-word" },
      { from: "Word", to: "PDF", path: "chuyen-word-sang-pdf" },
      { from: "Markdown", to: "Word", path: "chuyen-markdown-sang-word" },
      { from: "Word", to: "Markdown", path: "chuyen-word-sang-markdown" },
      { from: "Link, Wi-Fi, danh thiếp", to: "mã QR", path: "tao-ma-qr" },
      { from: "Ảnh chụp", to: "ảnh tách nền", path: "tach-nen-anh" },
    ],
    last: "Gặp lỗi, muốn góp ý, hay có việc gì cứ phải làm tay mãi? Viết cho tụi mình:",
  },
  en: {
    title: "Convert files, make QR codes, cut out photos. Right in your browser.",
    hello: "Office Tools puts everyday file jobs in one place. It’s free, with no sign-up and no watermark.",
    text: "Pick a job, add your file and download the result. Your file is deleted once it’s converted.",
    url: OFFICE_TOOLS_EN_URL,
    link: "Open Office Tools",
    to: "to",
    list: [
      { from: "PDF", to: "Word", path: "pdf-to-word" },
      { from: "Word", to: "PDF", path: "word-to-pdf" },
      { from: "Markdown", to: "Word", path: "markdown-to-word" },
      { from: "Word", to: "Markdown", path: "word-to-markdown" },
      { from: "Link, Wi-Fi, contact card", to: "QR code", path: "qr-code-generator" },
      { from: "Photo", to: "cut-out", path: "remove-background" },
    ],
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

      <section id="office-tools" className="app">
        <div className="in split">
          <header>
            <h2>Office Tools</h2>
            <p>{t.text}</p>
            <a href={t.url}>{t.link}</a>
          </header>
          <ul className="tools">
            {t.list.map((tool) => (
              <li key={tool.path}>
                <a href={`${t.url}/${tool.path}`}>
                  {tool.from} <span aria-label={t.to}>→</span> {tool.to}
                </a>
              </li>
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
