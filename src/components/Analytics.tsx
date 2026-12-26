"use client";

import Link from "next/link";
import Script from "next/script";
import { useSyncExternalStore } from "react";
import { clearAnalyticsCookies, readConsent, subscribeConsent, writeConsent } from "@/lib/consent";
import { GA_ID } from "@/lib/site";

/** Loads Google Analytics only after the visitor agrees. */
export function Analytics() {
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

  return (
    <section className="consent" aria-label="Lựa chọn về thống kê truy cập">
      <p>
        Cho phép Google Analytics đếm lượt xem trang này? Trang vẫn chạy bình thường nếu bạn từ chối.{" "}
        <Link href="/privacy">Xem chi tiết</Link>
      </p>
      <div>
        <button type="button" onClick={() => writeConsent("denied")}>Từ chối</button>
        <button type="button" onClick={() => writeConsent("granted")}>Đồng ý</button>
      </div>
    </section>
  );
}

/** Lets a visitor withdraw or change the choice at any time. */
export function ConsentReset() {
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
      Đổi lựa chọn thống kê
    </button>
  );
}
