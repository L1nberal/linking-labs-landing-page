import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Lora, Phudu } from "next/font/google";
import Link from "next/link";
import { Analytics, ConsentReset } from "@/components/Analytics";
import { ADSENSE_CLIENT, PRODUCTS, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const body = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

// Drawn after the hand-painted lettering of Vietnamese shop signs.
const display = Phudu({
  subsets: ["vietnamese", "latin"],
  variable: "--font-display",
  display: "swap",
});

// Only for the sample names on the invitation cards.
const card = Lora({ subsets: ["vietnamese", "latin"], variable: "--font-card", display: "swap", preload: false });

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: mấy trang web nhỏ, dùng được việc`, template: `%s | ${SITE_NAME}` },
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
    <html lang="vi" className={`${body.variable} ${display.variable} ${card.variable}`} suppressHydrationWarning data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Bỏ qua đến nội dung</a>
        <header className="top">
          <div className="in">
            <Link className="brand" href="/">{SITE_NAME}</Link>
            <nav aria-label="Điều hướng chính">
              <ul>
                <li><Link href="/#polyglot">Ứng dụng</Link></li>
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
                {PRODUCTS.map(({ id, name, url }) => url && <li key={id}><a href={url}>{name}</a></li>)}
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
