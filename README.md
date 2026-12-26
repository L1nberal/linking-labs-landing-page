# linking-labs.site

Trang chủ của Linking Labs: giới thiệu Wedly và Polyglot, bài viết, liên hệ, quyền riêng tư.
Next.js (App Router), mọi trang đều là trang tĩnh, không có cơ sở dữ liệu.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
npm run og      # vẽ lại ảnh chia sẻ khi HeroArt thay đổi
```

- Email liên hệ, tên người vận hành, ID AdSense: `src/lib/site.ts`
- Bài viết: `src/lib/posts.ts` (tự vào sitemap)
- `public/ads.txt` dùng chung cho mọi subdomain, **không được xóa**
- `next.config.ts` chuyển các đường dẫn cũ của Wedly sang `wedly.linking-labs.site`, **không được xóa**
- Google Analytics chỉ chạy khi có `NEXT_PUBLIC_GA_MEASUREMENT_ID` và khách đã đồng ý
- Sửa trang quyền riêng tư trước khi bật quảng cáo hoặc thêm biểu mẫu
