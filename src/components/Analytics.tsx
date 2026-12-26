"use client";

import Link from "next/link";
import Script from "next/script";
import { useSyncExternalStore } from "react";
import { clearAnalyticsCookies, readConsent, subscribeConsent, writeConsent } from "@/lib/consent";
import type { Lang } from "@/lib/i18n";
import { GA_ID } from "@/lib/site";

const TEXT = {
  vi: {
    label: "Lựa chọn về thống kê truy cập",
    ask: "Cho phép Google Analytics đếm lượt xem trang này? Trang vẫn chạy bình thường nếu bạn từ chối.",
    more: "Xem chi tiết", privacy: "/privacy", no: "Từ chối", yes: "Đồng ý", reset: "Đổi lựa chọn thống kê",
  },
  en: {
    label: "Analytics choice",
    ask: "May Google Analytics count visits to this page? The site works the same if you say no.",
    more: "Details", privacy: "/en/privacy", no: "Decline", yes: "Allow", reset: "Change analytics choice",
  },
};

/** Loads Google Analytics only after the visitor agrees. */
export function Analytics({ lang }: { lang: Lang }) {
  // "denied" on the server keeps both the bar and the script out of the HTML.
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => "denied" as const);
  if (!GA_ID || consent === "denied") return null;

  if (consent === "granted") {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <Script id="ga-init">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());gtag('config','${GA_ID}',{allow_google_signals:false});`}
        </Script>
      </>
    );
  }

  const t = TEXT[lang];
  return (
    <section className="consent" aria-label={t.label}>
      <p>
        {t.ask} <Link href={t.privacy}>{t.more}</Link>
      </p>
      <div>
        <button type="button" onClick={() => writeConsent("denied")}>{t.no}</button>
        <button type="button" onClick={() => writeConsent("granted")}>{t.yes}</button>
      </div>
    </section>
  );
}

/** Lets a visitor withdraw or change the choice at any time. */
export function ConsentReset({ lang }: { lang: Lang }) {
  if (!GA_ID) return null;
  return (
    <button
      type="button"
      className="link"
      onClick={() => {
        writeConsent(null);
        clearAnalyticsCookies();
        // A loaded gtag script cannot be unloaded, so start a clean page.
        location.reload();
      }}
    >
      {TEXT[lang].reset}
    </button>
  );
}
