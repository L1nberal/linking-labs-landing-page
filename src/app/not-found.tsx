import Link from "next/link";
import { TextPage } from "@/components/TextPage";
import { WEDLY_URL } from "@/lib/site";

export default function NotFound() {
  return (
    <TextPage title="Không tìm thấy trang này" lead="Đường link có thể bị gõ thiếu, hoặc trang đã được chuyển đi.">
      <ul>
        <li><Link href="/">Về trang chủ</Link></li>
        <li><Link href="/blog">Xem các bài viết</Link></li>
        <li><a href={WEDLY_URL}>Tìm thiệp cưới trên Wedly</a></li>
      </ul>
    </TextPage>
  );
}
