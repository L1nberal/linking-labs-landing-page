import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site.ts";

export type Lang = "vi" | "en";

/** Vietnamese article slug to its English counterpart. Every article needs a line here. */
export const POST_SLUGS: Record<string, string> = {
  "ghi-gi-tren-thiep-cuoi": "vietnamese-wedding-invitation-wording",
  "thiep-cuoi-online-hay-thiep-in": "digital-vs-paper-wedding-invitations",
  "ma-qr-tren-thiep-cuoi": "qr-code-on-wedding-invitation",
  "hoc-tu-vung-theo-ngu-canh": "learn-vocabulary-in-context",
  "lap-lai-ngat-quang": "spaced-repetition-schedule",
  "hoc-ngoai-ngu-qua-phu-de-youtube": "learn-a-language-with-youtube-subtitles",
};

/** Every page as its Vietnamese and English address. */
export const PAGES: Record<Lang, string>[] = [
  { vi: "/", en: "/en" },
  ...["/blog", "/about", "/contact", "/privacy"].map((path) => ({ vi: path, en: `/en${path}` })),
  ...Object.entries(POST_SLUGS).map(([vi, en]) => ({ vi: `/blog/${vi}`, en: `/en/blog/${en}` })),
];

/** The same page in both languages; an unknown address leads to the home pages. */
export function findPage(path: string) {
  return PAGES.find((page) => page.vi === path || page.en === path) ?? PAGES[0];
}

export function languages(page: Record<Lang, string>, base = "") {
  return { vi: base + page.vi, en: base + page.en, "x-default": base + page.en };
}

const OG = {
  vi: { url: "/opengraph-image.png", alt: "Linking Labs: thiệp cưới, thẻ từ vựng, tài liệu kèm mã QR và vợt cầu lông nối nhau bằng một sợi chỉ đỏ" },
  en: { url: "/opengraph-image-en.png", alt: "Linking Labs: a wedding invitation, word cards, documents with a QR code and a badminton racket on one red thread" },
};

/** Title, description, canonical, hreflang and share card of one page. */
export function pageMeta(lang: Lang, path: string, title: Metadata["title"], description: string, published?: string): Metadata {
  const shared = {
    title: typeof title === "string" ? title : undefined,
    description,
    url: path,
    siteName: SITE_NAME,
    locale: lang === "vi" ? "vi_VN" : "en_US",
    alternateLocale: lang === "vi" ? "en_US" : "vi_VN",
    images: [{ ...OG[lang], width: 1200, height: 630 }],
  };
  return {
    // Article titles go without the site name, so search results show them whole.
    title: published && typeof title === "string" ? { absolute: title } : title,
    description,
    alternates: { canonical: path, languages: languages(findPage(path)) },
    openGraph: published ? { ...shared, type: "article", publishedTime: published } : { ...shared, type: "website" },
  };
}

export const homeUrl = (lang: Lang) => (lang === "vi" ? SITE_URL : `${SITE_URL}/en`);
