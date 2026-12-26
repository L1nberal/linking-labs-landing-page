import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import Link from "next/link";
import { Analytics, ConsentReset } from "@/components/Analytics";
import { ADSENSE_CLIENT, POLYGLOT_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, WEDLY_URL } from "@/lib/site";
import "./globals.css";

const body = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#ffd54a" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: ứng dụng web nhỏ cho việc thật`, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
  // Proves site ownership to AdSense without loading any ad script.
  other: { "google-adsense-account": ADSENSE_CLIENT },
  openGraph: { type: "website", locale: "vi_VN", siteName: SITE_NAME },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={body.variable}>
      <body>
        <a className="skip" href="#main">Bỏ qua đến nội dung</a>
        <header className="top">
          <div className="in">
            <Link className="brand" href="/">{SITE_NAME}</Link>
            <nav aria-label="Điều hướng chính">
              <ul>
                <li><Link href="/blog">Bài viết</Link></li>
                <li><Link href="/about">Giới thiệu</Link></li>
                <li><Link href="/contact">Liên hệ</Link></li>
              </ul>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="in">
            <p>© 2026 {SITE_NAME}</p>
            <nav aria-label="Chân trang">
              <ul>
                <li><a href={WEDLY_URL}>Wedly</a></li>
                <li><a href={POLYGLOT_URL}>Polyglot</a></li>
                <li><Link href="/privacy">Quyền riêng tư</Link></li>
                <li><Link href="/contact">Liên hệ</Link></li>
              </ul>
              <ConsentReset />
            </nav>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
