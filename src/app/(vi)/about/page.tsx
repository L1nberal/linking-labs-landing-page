import Link from "next/link";
import { TextPage } from "@/components/TextPage";
import { pageMeta } from "@/lib/i18n";
import { EZ_SPORT_URL, OFFICE_TOOLS_URL, POLYGLOT_URL, WEDLY_URL } from "@/lib/site";

export const metadata = pageMeta("vi", "/about", "Giới thiệu", "Linking Labs làm web nhỏ ở Việt Nam: Polyglot để học từ vựng, Office Tools để đổi file, game EZ Sport và Wedly để làm thiệp cưới online.");

export default function AboutPage() {
  return (
    <TextPage title="Về Linking Labs" lead="Linking Labs làm web nhỏ ở Việt Nam. Mỗi trang lo một việc, mở trình duyệt là dùng.">
      <p>
        <a href={POLYGLOT_URL}>Polyglot</a> để học từ tiếng Anh, tiếng Trung từ chính bài mình đọc, rồi ôn lại bằng thẻ.
      </p>
      <p>
        <a href={OFFICE_TOOLS_URL}>Office Tools</a> để đổi file PDF, Word, Markdown, tạo mã QR và tách nền ảnh. Miễn phí,
        không cần tài khoản.
      </p>
      <p>
        <a href={EZ_SPORT_URL}>EZ Sport</a> là game 3D đặt ở Đà Nẵng, chơi ngay trên trình duyệt. Cầu lông đã mở, bóng bàn và
        pickleball mở sau.
      </p>
      <p>
        <a href={WEDLY_URL}>Wedly</a> để làm thiệp cưới. Chọn mẫu, sửa chữ, gửi link hoặc mã QR cho khách. Thiết kế thử
        thì chưa cần đăng nhập.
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
