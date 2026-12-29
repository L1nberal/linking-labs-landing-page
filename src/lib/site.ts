export const SITE_URL = "https://linking-labs.site";
export const SITE_NAME = "Linking Labs";
export const SITE_TITLE = {
  vi: "Linking Labs: học từ vựng, công cụ PDF, thiệp cưới online",
  en: "Linking Labs: vocabulary, PDF tools and wedding invites",
};
export const SITE_DESCRIPTION = {
  vi: "Học từ vựng theo ngữ cảnh với Polyglot, chuyển PDF sang Word và tạo mã QR với Office Tools, chơi cầu lông 3D trên trình duyệt với EZ Sport, làm thiệp cưới online với Wedly.",
  en: "Learn words in context with Polyglot, use free PDF, Word and QR tools, make online wedding invitations with Wedly, and play EZ Sport, a 3D badminton game.",
};

/** Who runs the site, as named in the privacy policy. */
export const OPERATOR = "Linking Labs";
/** Public contact address, the same one Wedly shows. */
export const CONTACT_EMAIL: string | null = "tranlinh1542k@gmail.com";

export const ADSENSE_CLIENT = "ca-pub-2632363485782050";
export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || null;
export const PRIVACY_UPDATED = "2026-12-26";

export const WEDLY_URL = "https://wedly.linking-labs.site";
export const POLYGLOT_URL = "https://polyglotta.linking-labs.site/vi";
export const POLYGLOT_EN_URL = "https://polyglotta.linking-labs.site/en";
export const OFFICE_TOOLS_URL = "https://office-tools.linking-labs.site/vi";
/** Office Tools serves English at its root; it has no /en. */
export const OFFICE_TOOLS_EN_URL = "https://office-tools.linking-labs.site";
/** The game has one address; its interface is Vietnamese only. */
export const EZ_SPORT_URL = "https://ez-sport.linking-labs.site";

/** Public apps for the footer, in the order they appear on the home page. */
export const PRODUCTS = [
  { name: "Polyglot", vi: POLYGLOT_URL, en: POLYGLOT_EN_URL },
  { name: "Office Tools", vi: OFFICE_TOOLS_URL, en: OFFICE_TOOLS_EN_URL },
  { name: "EZ Sport", vi: EZ_SPORT_URL, en: EZ_SPORT_URL },
  { name: "Wedly", vi: WEDLY_URL, en: `${WEDLY_URL}/en` },
];

export function formatDate(iso: string, lang: "vi" | "en" = "vi") {
  const [y, m, d] = iso.split("-");
  if (lang === "vi") return `${d}/${m}/${y}`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
