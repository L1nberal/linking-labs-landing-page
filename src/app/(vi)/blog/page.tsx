import { pageMeta } from "@/lib/i18n";
import { BlogView } from "@/views/BlogView";

export const metadata = pageMeta(
  "vi",
  "/blog",
  "Bài viết về đám cưới và học ngoại ngữ",
  "Cách ghi nội dung thiệp cưới, chọn thiệp online hay thiệp in, học từ vựng theo ngữ cảnh, ôn bằng lặp lại ngắt quãng và học tiếng Anh qua YouTube.",
);

export default function BlogPage() {
  return <BlogView lang="vi" />;
}
