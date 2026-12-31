import type { MetadataRoute } from "next";
import { languages, PAGES } from "@/lib/i18n";
import { PRIVACY_UPDATED, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) =>
    [page.vi, page.en].map((path) => ({
      url: SITE_URL + path,
      lastModified: page.vi === "/privacy" ? PRIVACY_UPDATED : undefined,
      alternates: { languages: languages(page, SITE_URL) },
    })),
  );
}
