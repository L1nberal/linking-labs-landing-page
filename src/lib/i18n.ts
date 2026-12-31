import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site.ts";

export type Lang = "vi" | "en";

/** Every page as its Vietnamese and English address. */
export const PAGES: Record<Lang, string>[] = [
  { vi: "/", en: "/en" },
  ...["/about", "/contact", "/privacy"].map((path) => ({ vi: path, en: `/en${path}` })),
];

/** The same page in both languages; an unknown address leads to the home pages. */
export function findPage(path: string) {
  return PAGES.find((page) => page.vi === path || page.en === path) ?? PAGES[0];
}

export function languages(page: Record<Lang, string>, base = "") {
  return { vi: base + page.vi, en: base + page.en, "x-default": base + page.en };
}

const OG_ALT = {
  vi: "Linking Labs: file PDF, file Word, mã QR và ảnh tách nền treo trên một sợi chỉ đỏ",
  en: "Linking Labs: a PDF, a Word file, a QR code and a cut-out photo hanging from one red thread",
};

/** Title, description, canonical, hreflang and share card of one page. */
export function pageMeta(lang: Lang, path: string, title: Metadata["title"], description: string): Metadata {
  const shared = {
    title: typeof title === "string" ? title : undefined,
    description,
    url: path,
    siteName: SITE_NAME,
    locale: lang === "vi" ? "vi_VN" : "en_US",
    alternateLocale: lang === "vi" ? "en_US" : "vi_VN",
    images: [{ url: "/opengraph-image.png", alt: OG_ALT[lang], width: 1200, height: 630 }],
  };
  return {
    title,
    description,
    alternates: { canonical: path, languages: languages(findPage(path)) },
    openGraph: { ...shared, type: "website" },
  };
}

export const homeUrl = (lang: Lang) => (lang === "vi" ? SITE_URL : `${SITE_URL}/en`);
