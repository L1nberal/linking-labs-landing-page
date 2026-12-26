import type { Metadata } from "next";
import { ContactEmail } from "@/components/ContactEmail";
import { TextPage } from "@/components/TextPage";
import { formatDate, GA_ID, OFFICE_TOOLS_URL, OPERATOR, POLYGLOT_URL, PRIVACY_UPDATED, WEDLY_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chính sách quyền riêng tư",
  description: "Trang linking-labs.site xử lý dữ liệu gì, để làm gì và bạn có những quyền nào.",
  alternates: { canonical: "/privacy" },
};

// Update this page before adding ads, forms or any other tracking to the site.
export default function PrivacyPage() {
  return (
    <TextPage
      title="Chính sách quyền riêng tư"
      lead={`Áp dụng cho trang linking-labs.site, do ${OPERATOR} vận hành. Cập nhật lần cuối: ${formatDate(PRIVACY_UPDATED)}.`}
    >
      <p>
        Mỗi ứng dụng có chính sách riêng, vì các ứng dụng xử lý nhiều dữ liệu hơn trang này:{" "}
        <a href={`${WEDLY_URL}/bao-mat`}>Wedly</a>, <a href={`${POLYGLOT_URL}/privacy`}>Polyglot</a> và{" "}
        <a href={`${OFFICE_TOOLS_URL}/quyen-rieng-tu`}>Office Tools</a>.
      </p>

      <h2>Dữ liệu được xử lý</h2>
      <ul>
        <li>
          <strong>Dữ liệu kỹ thuật khi mở trang.</strong> Nhà cung cấp máy chủ (Vercel) nhận địa chỉ IP, loại trình
          duyệt và trang bạn mở, để gửi trang về cho bạn và chống tấn công.
        </li>
        <li>
          <strong>Email bạn gửi.</strong> Chúng tôi dùng địa chỉ và nội dung email để trả lời và xử lý yêu cầu của bạn.
        </li>
        {GA_ID && (
          <li>
            <strong>Thống kê truy cập, chỉ khi bạn đồng ý.</strong> Google Analytics đặt cookie và nhận trang bạn xem,
            loại thiết bị và vị trí gần đúng. Lựa chọn của bạn được lưu trong trình duyệt.
          </li>
        )}
      </ul>
      <p>Trang này không có tài khoản, không có biểu mẫu và hiện không hiển thị quảng cáo.</p>

      {GA_ID && (
        <>
          <h2>Thay đổi lựa chọn thống kê</h2>
          <p>
            Bạn có thể bấm “Đổi lựa chọn thống kê” ở cuối trang bất cứ lúc nào. Khi đó, cookie thống kê của trang này
            bị xóa và chúng tôi sẽ hỏi lại bạn.
          </p>
        </>
      )}

      <h2>Chia sẻ và chuyển ra nước ngoài</h2>
      <p>
        Chúng tôi không bán dữ liệu cá nhân. Các nhà cung cấp nêu trên có thể xử lý dữ liệu trên máy chủ ở ngoài Việt
        Nam. Chúng tôi cũng có thể phải cung cấp dữ liệu khi cơ quan có thẩm quyền yêu cầu theo pháp luật.
      </p>

      <h2>Thời gian lưu</h2>
      <p>
        Email được giữ đến khi xử lý xong yêu cầu, hoặc lâu hơn nếu pháp luật đòi hỏi. Dữ liệu kỹ thuật
        {GA_ID ? " và thống kê được lưu" : " được lưu"} theo thời hạn của nhà cung cấp.
      </p>

      <h2>Quyền của bạn</h2>
      <p>
        Bạn có thể yêu cầu xem, sửa, xóa hoặc hạn chế xử lý dữ liệu của mình, rút lại sự đồng ý, phản đối việc xử lý và
        khiếu nại theo pháp luật Việt Nam. Hãy gửi yêu cầu đến email bên dưới.
      </p>

      <h2>Liên hệ</h2>
      <p>{OPERATOR}: <ContactEmail /></p>
    </TextPage>
  );
}
