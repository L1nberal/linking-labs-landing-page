import type { Metadata } from "next";
import Link from "next/link";
import { ContactEmail } from "@/components/ContactEmail";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = {
  title: "Liên hệ",
  description: "Cách liên hệ Linking Labs để báo lỗi, góp ý hoặc gửi yêu cầu về dữ liệu cá nhân.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <TextPage title="Liên hệ" lead="Gửi email cho chúng tôi khi bạn gặp lỗi, muốn góp ý hoặc có yêu cầu về dữ liệu của mình.">
      <p>Email: <ContactEmail /></p>
      <h2>Để chúng tôi xử lý nhanh hơn</h2>
      <ul>
        <li><strong>Báo lỗi:</strong> cho biết bạn dùng Wedly hay Polyglot, link của trang bị lỗi, và bạn đã bấm gì trước đó.</li>
        <li><strong>Yêu cầu về dữ liệu:</strong> cho biết bạn muốn xem, sửa hay xóa dữ liệu, và gửi từ email bạn đã dùng để đăng nhập.</li>
        <li><strong>Sai sót trong bài viết:</strong> gửi tên bài và câu cần sửa.</li>
      </ul>
      <p>Đừng gửi mật khẩu hoặc mã xác minh qua email. Chúng tôi không bao giờ hỏi những thông tin này.</p>
      <p>Cách chúng tôi dùng thông tin bạn gửi được ghi trong <Link href="/privacy">chính sách quyền riêng tư</Link>.</p>
    </TextPage>
  );
}
