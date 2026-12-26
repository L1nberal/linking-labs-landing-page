export const SITE_URL = "https://linking-labs.site";
export const SITE_NAME = "Linking Labs";
export const SITE_DESCRIPTION =
  "Linking Labs làm các ứng dụng web nhỏ, dễ dùng cho người Việt: Wedly để tạo thiệp cưới online và Polyglot để học từ vựng theo ngữ cảnh.";

/** Who runs the site, as named in the privacy policy. */
export const OPERATOR = "Linking Labs";
/** Public contact address, the same one Wedly shows. */
export const CONTACT_EMAIL: string | null = "tranlinh1542k@gmail.com";

export const ADSENSE_CLIENT = "ca-pub-2632363485782050";
export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || null;
export const PRIVACY_UPDATED = "2026-12-26";

export const WEDLY_URL = "https://wedly.linking-labs.site";
export const POLYGLOT_URL = "https://polyglotta.linking-labs.site/vi";

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
