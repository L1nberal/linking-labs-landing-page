import Link from "next/link";
import { TextPage } from "@/components/TextPage";
import { pageMeta } from "@/lib/i18n";
import { OFFICE_TOOLS_URL } from "@/lib/site";

export const metadata = pageMeta("vi", "/about", "Giới thiệu", "Linking Labs làm Office Tools ở Việt Nam: công cụ online miễn phí để đổi file PDF, Word, Markdown, tạo mã QR và tách nền ảnh.");

export default function AboutPage() {
  return (
    <TextPage title="Về Linking Labs" lead="Linking Labs làm Office Tools ở Việt Nam. Mở trình duyệt là dùng, không phải cài gì.">
      <p>
        <a href={OFFICE_TOOLS_URL}>Office Tools</a> để đổi file PDF, Word, Markdown, tạo mã QR và tách nền ảnh. Miễn phí,
        không cần tài khoản.
      </p>
      <h2>Về các bài viết</h2>
      <p>
        Một số <Link href="/blog">bài viết</Link> có nhắc tới Wedly và Polyglot vì đó là đồ nhà làm. Cách làm trong bài vẫn
        dùng được với công cụ khác.
      </p>
      <p>Thấy chỗ nào sai thì <Link href="/contact">viết cho tụi mình</Link>.</p>
    </TextPage>
  );
}
