import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Lora, Phudu } from "next/font/google";
import Link from "next/link";
import { Analytics, ConsentReset } from "@/components/Analytics";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import type { Lang } from "@/lib/i18n";
import { ADSENSE_CLIENT, PRODUCTS, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import "@/app/globals.css";

const body = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

// Drawn after the hand-painted lettering of Vietnamese shop signs.
const display = Phudu({
  subsets: ["vietnamese", "latin"],
  variable: "--font-display",
  display: "swap",
});

// Only for the sample names on the invitation cards.
const card = Lora({ subsets: ["vietnamese", "latin"], variable: "--font-card", display: "swap", preload: false });

export const viewport: Viewport = { themeColor: "#ffffff" };

const TEXT = {
  vi: {
    skip: "Bỏ qua đến nội dung", main: "Điều hướng chính", foot: "Chân trang", home: "/", base: "",
    apps: "Ứng dụng", blog: "Bài viết", about: "Giới thiệu", contact: "Liên hệ", privacy: "Quyền riêng tư",
  },
  en: {
    skip: "Skip to content", main: "Main", foot: "Footer", home: "/en", base: "/en",
    apps: "Apps", blog: "Articles", about: "About", contact: "Contact", privacy: "Privacy",
  },
};

export function siteMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: SITE_TITLE[lang], template: `%s | ${SITE_NAME}` },
    description: SITE_DESCRIPTION[lang],
    applicationName: SITE_NAME,
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
    // Proves site ownership to AdSense without loading any ad script.
    other: { "google-adsense-account": ADSENSE_CLIENT },
    twitter: { card: "summary_large_image" },
  };
}

/** The whole document around a page. Each language has its own root layout that renders this. */
export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = TEXT[lang];
  return (
    <html lang={lang} className={`${body.variable} ${display.variable} ${card.variable}`} suppressHydrationWarning data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">{t.skip}</a>
        <header className="top">
          <div className="in">
            <Link className="brand" href={t.home}>{SITE_NAME}</Link>
            <nav aria-label={t.main}>
              <ul>
                <li><Link href={`${t.home}#polyglot`}>{t.apps}</Link></li>
                <li><Link href={`${t.base}/blog`}>{t.blog}</Link></li>
                <li><Link href={`${t.base}/about`}>{t.about}</Link></li>
                <li><Link href={`${t.base}/contact`}>{t.contact}</Link></li>
              </ul>
            </nav>
            <LanguageSwitch lang={lang} />
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="in">
            <p>© 2026 {SITE_NAME}</p>
            <nav aria-label={t.foot}>
              <ul>
                {PRODUCTS.map((app) => <li key={app.name}><a href={app[lang]}>{app.name}</a></li>)}
                <li><Link href={`${t.base}/privacy`}>{t.privacy}</Link></li>
                <li><Link href={`${t.base}/contact`}>{t.contact}</Link></li>
              </ul>
              <ConsentReset lang={lang} />
            </nav>
          </div>
        </footer>
        <Analytics lang={lang} />
      </body>
    </html>
  );
}
