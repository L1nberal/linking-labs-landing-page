export const SITE_URL = "https://linking-labs.site";
export const SITE_NAME = "Linking Labs";
export const SITE_DESCRIPTION =
  "Mấy trang web nhỏ của Linking Labs: làm thiệp cưới (Wedly), học từ vựng (Polyglot), đổi file PDF và Word (Office Tools), chơi cầu lông (EZ Sport).";

/** Who runs the site, as named in the privacy policy. */
export const OPERATOR = "Linking Labs";
/** Public contact address, the same one Wedly shows. */
export const CONTACT_EMAIL: string | null = "tranlinh1542k@gmail.com";

export const ADSENSE_CLIENT = "ca-pub-2632363485782050";
export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || null;
export const PRIVACY_UPDATED = "2026-12-26";

export const WEDLY_URL = "https://wedly.linking-labs.site";
export const POLYGLOT_URL = "https://polyglotta.linking-labs.site/vi";
export const OFFICE_TOOLS_URL = "https://office-tools.linking-labs.site/vi";

/** Apps in the order they appear on the home page; `url: null` means not public yet. */
export const PRODUCTS = [
  { id: "wedly", name: "Wedly", url: WEDLY_URL },
  { id: "polyglot", name: "Polyglot", url: POLYGLOT_URL },
  { id: "office-tools", name: "Office Tools", url: OFFICE_TOOLS_URL },
  { id: "ez-sport", name: "EZ Sport", url: null },
];

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
