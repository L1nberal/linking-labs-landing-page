import type { Metadata } from "next";
import Link from "next/link";
import { Shell, siteMetadata } from "@/components/Shell";
import { TextPage } from "@/components/TextPage";
import { OFFICE_TOOLS_URL } from "@/lib/site";

export { viewport } from "@/components/Shell";
export const metadata: Metadata = { ...siteMetadata("vi"), title: "Không tìm thấy trang | Linking Labs" };

/** One page serves both languages, because an unknown address belongs to neither. */
export default function NotFound() {
  return (
    <Shell lang="vi">
      <TextPage title="Không tìm thấy trang này" lead="Đường link có thể bị gõ thiếu, hoặc trang đã được chuyển đi.">
        <ul>
          <li><Link href="/">Về trang chủ</Link></li>
          <li><a href={OFFICE_TOOLS_URL}>Mở Office Tools</a></li>
        </ul>
        <p lang="en">This page doesn&apos;t exist. <Link href="/en">Go to the English home page</Link>.</p>
      </TextPage>
    </Shell>
  );
}
