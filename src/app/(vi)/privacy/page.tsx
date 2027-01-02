import { ContactEmail } from "@/components/ContactEmail";
import { TextPage } from "@/components/TextPage";
import { pageMeta } from "@/lib/i18n";
import { formatDate, GA_ID, OFFICE_TOOLS_URL, OPERATOR, POLYGLOT_URL, PRIVACY_UPDATED, WEDLY_URL } from "@/lib/site";

export const metadata = pageMeta("vi", "/privacy", "Chính sách quyền riêng tư", "Trang linking-labs.site xử lý dữ liệu gì, để làm gì và bạn có những quyền nào.");

// Update this page before adding ads, forms or any other tracking to the site.
export default function PrivacyPage() {
  return (
    <TextPage
      title="Chính sách quyền riêng tư"
      lead={`Áp dụng cho trang linking-labs.site, do ${OPERATOR} vận hành. Cập nhật lần cuối: ${formatDate(PRIVACY_UPDATED)}.`}
    >
      <h2>Trang này nhận dữ liệu gì</h2>
      <ul>
        <li>
          <strong>Khi bạn mở trang:</strong> Vercel, nơi đặt máy chủ, nhận địa chỉ IP, loại trình duyệt và trang bạn mở
          để gửi trang về cho bạn và chống tấn công.
        </li>
        <li><strong>Khi bạn gửi email:</strong> mình dùng địa chỉ và nội dung email để trả lời bạn.</li>
        {GA_ID && (
          <li>
            <strong>Khi bạn đồng ý thống kê:</strong> Google Analytics dùng cookie để ghi trang bạn xem, loại thiết bị và
            vị trí gần đúng. Muốn đổi ý, bấm “Đổi lựa chọn thống kê” ở cuối trang.
          </li>
        )}
      </ul>

      <h2>Dữ liệu được giữ và chia sẻ thế nào</h2>
      <p>
        Mình không bán dữ liệu của bạn, và chỉ cung cấp cho cơ quan có thẩm quyền khi pháp luật yêu cầu. Email được giữ
        đến khi xong việc, hoặc lâu hơn nếu pháp luật đòi hỏi. Phần còn lại do {GA_ID ? "Vercel và Google" : "Vercel"} lưu
        theo thời hạn của họ, có thể trên máy chủ ở nước ngoài.
      </p>

      <h2>Quyền của bạn</h2>
      <p>
        Bạn có thể xem, sửa, xóa dữ liệu của mình, hạn chế hoặc phản đối việc dùng dữ liệu, rút lại sự đồng ý và khiếu nại
        theo pháp luật Việt Nam. Chỉ cần gửi email cho {OPERATOR}: <ContactEmail />
      </p>

      <h2>Các trang khác</h2>
      <p>
        Mỗi trang có chính sách riêng: <a href={`${OFFICE_TOOLS_URL}/quyen-rieng-tu`}>Office Tools</a>,{" "}
        <a href={`${WEDLY_URL}/bao-mat`}>Wedly</a> và <a href={`${POLYGLOT_URL}/privacy`}>Polyglot</a>.
      </p>
    </TextPage>
  );
}
