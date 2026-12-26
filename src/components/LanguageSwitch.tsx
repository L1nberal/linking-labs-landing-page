"use client";

import { usePathname } from "next/navigation";
import { findPage, type Lang } from "@/lib/i18n";

/** One plain link to this same page in the other language, so search engines can follow it too. */
export function LanguageSwitch({ lang }: { lang: Lang }) {
  const page = findPage(usePathname());
  const other = lang === "vi" ? "en" : "vi";
  return (
    <a className="lang" href={page[other]} hrefLang={other} lang={other}>
      {other === "en" ? "English" : "Tiếng Việt"}
    </a>
  );
}
