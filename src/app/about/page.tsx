import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/TextPage";
import { POLYGLOT_URL, WEDLY_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: "Linking Labs là nơi phát triển Wedly và Polyglot, hai ứng dụng web nhỏ làm tại Việt Nam.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <TextPage
      title="Về Linking Labs"
      lead="Linking Labs phát triển các ứng dụng web nhỏ tại Việt Nam. Mỗi ứng dụng tập trung làm tốt một việc."
    >
      <h2>Chúng tôi đang làm gì</h2>
      <p>
        <a href={WEDLY_URL}>Wedly</a> giúp các cặp đôi tự làm thiệp cưới mà không cần biết thiết kế. Bạn chọn mẫu,
        sửa nội dung, rồi gửi link hoặc mã QR cho khách. Bạn có thể thiết kế thử trước khi đăng nhập.
      </p>
      <p>
        <a href={POLYGLOT_URL}>Polyglot</a> dành cho người học tiếng Anh hoặc tiếng Trung. Ứng dụng giải thích từ
        trong đúng câu bạn đang đọc, rồi giúp bạn ôn lại bằng thẻ ghi nhớ.
      </p>
      <h2>Cách chúng tôi làm</h2>
      <ul>
        <li><strong>Viết cho người Việt trước.</strong> Cả hai ứng dụng đều có giao diện tiếng Việt đầy đủ dấu.</li>
        <li><strong>Chạy trên trình duyệt.</strong> Bạn không phải cài đặt gì, dùng điện thoại hay máy tính đều được.</li>
        <li><strong>Nói rõ về dữ liệu.</strong> Mỗi trang đều có chính sách quyền riêng tư riêng, ghi những gì trang đó thu thập.</li>
      </ul>
      <h2>Về các bài viết</h2>
      <p>
        <Link href="/blog">Mục bài viết</Link> chia sẻ cách làm thiệp cưới và học ngoại ngữ. Trong bài có thể nhắc
        đến ứng dụng của chính chúng tôi, nhưng các hướng dẫn vẫn dùng được khi bạn chọn công cụ khác.
      </p>
      <p>Bạn thấy chỗ nào sai hoặc muốn góp ý? Hãy xem <Link href="/contact">trang liên hệ</Link>.</p>
    </TextPage>
  );
}
