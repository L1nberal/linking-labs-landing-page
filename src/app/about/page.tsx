import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/TextPage";
import { OFFICE_TOOLS_URL, POLYGLOT_URL, WEDLY_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: "Linking Labs làm Wedly, Polyglot, Office Tools và game EZ Sport tại Việt Nam.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <TextPage title="Về Linking Labs" lead="Linking Labs làm web nhỏ ở Việt Nam. Mỗi trang lo một việc, mở trình duyệt là dùng.">
      <p>
        <a href={WEDLY_URL}>Wedly</a> để làm thiệp cưới. Chọn mẫu, sửa chữ, gửi link hoặc mã QR cho khách. Thiết kế thử
        thì chưa cần đăng nhập.
      </p>
      <p>
        <a href={POLYGLOT_URL}>Polyglot</a> để học từ tiếng Anh, tiếng Trung từ chính bài mình đọc, rồi ôn lại bằng thẻ.
      </p>
      <p>
        <a href={OFFICE_TOOLS_URL}>Office Tools</a> để đổi file PDF, Word, Markdown, tạo mã QR và tách nền ảnh. Miễn phí,
        không cần tài khoản.
      </p>
      <p>EZ Sport là game 3D có cầu lông, bóng bàn và pickleball ở Đà Nẵng. Game đang làm, chưa mở.</p>
      <h2>Về các bài viết</h2>
      <p>
        Một số <Link href="/blog">bài viết</Link> có nhắc tới Wedly và Polyglot vì đó là đồ nhà làm. Cách làm trong bài vẫn
        dùng được với công cụ khác.
      </p>
      <p>Thấy chỗ nào sai thì <Link href="/contact">viết cho tụi mình</Link>.</p>
    </TextPage>
  );
}
