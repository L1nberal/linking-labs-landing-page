import Link from "next/link";
import { TextPage } from "@/components/TextPage";
import { pageMeta } from "@/lib/i18n";
import { OFFICE_TOOLS_URL } from "@/lib/site";

export const metadata = pageMeta("vi", "/about", "Giới thiệu", "Linking Labs làm Office Tools ở Việt Nam: công cụ online miễn phí để đổi file PDF, Word, Markdown, tạo mã QR và tách nền ảnh.");

export default function AboutPage() {
  return (
    <TextPage title="Về Linking Labs" lead="Linking Labs làm mấy trang web nhỏ ở Việt Nam, tiện và được việc. Mở trình duyệt là dùng.">
      <p>
        <a href={OFFICE_TOOLS_URL}>Office Tools</a> để đổi file PDF, Word, Markdown, tạo mã QR và tách nền ảnh. Miễn phí,
        không cần tài khoản.
      </p>
      <p>Mấy trang khác sắp ra mắt.</p>
      <p>Thấy chỗ nào sai thì <Link href="/contact">viết cho tụi mình</Link>.</p>
    </TextPage>
  );
}
