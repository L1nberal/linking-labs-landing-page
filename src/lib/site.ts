export const SITE_URL = "https://linking-labs.site";
export const SITE_NAME = "Linking Labs";
export const SITE_TITLE = {
  vi: "Linking Labs: công cụ PDF, Word, mã QR và tách nền ảnh",
  en: "Linking Labs: free PDF, Word, QR code and photo tools",
};
export const SITE_DESCRIPTION = {
  vi: "Office Tools của Linking Labs: chuyển PDF sang Word, Word sang PDF, đổi Markdown, tạo mã QR, tách nền ảnh online miễn phí. Không cần đăng ký.",
  en: "Office Tools by Linking Labs: convert PDF, Word and Markdown files, make QR codes and remove photo backgrounds online for free. No sign-up.",
};

/** Who runs the site, as named in the privacy policy. */
export const OPERATOR = "Linking Labs";
/** Public contact address, the same one Wedly shows. */
export const CONTACT_EMAIL: string | null = "tranlinh1542k@gmail.com";

export const ADSENSE_CLIENT = "ca-pub-2632363485782050";
export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || null;
export const PRIVACY_UPDATED = "2026-12-26";

/** Wedly and Polyglot are no longer promoted here; the articles and the privacy page still name them. */
export const WEDLY_URL = "https://wedly.linking-labs.site";
export const POLYGLOT_URL = "https://polyglotta.linking-labs.site/vi";
export const POLYGLOT_EN_URL = "https://polyglotta.linking-labs.site/en";
export const OFFICE_TOOLS_URL = "https://office-tools.linking-labs.site/vi";
/** Office Tools serves English at its root; it has no /en. */
export const OFFICE_TOOLS_EN_URL = "https://office-tools.linking-labs.site";

export function formatDate(iso: string, lang: "vi" | "en" = "vi") {
  const [y, m, d] = iso.split("-");
  if (lang === "vi") return `${d}/${m}/${y}`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
