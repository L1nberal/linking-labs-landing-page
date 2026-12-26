# linking-labs.site

Trang chủ của Linking Labs: giới thiệu các ứng dụng, bài viết, liên hệ, quyền riêng tư.
Next.js (App Router), mọi trang đều là trang tĩnh, không có cơ sở dữ liệu.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

- Email liên hệ, tên người vận hành, ID AdSense: `src/lib/site.ts`
- Hai ngôn ngữ: tiếng Việt ở gốc (`src/app/(vi)`), tiếng Anh ở `/en` (`src/app/en`). Khung chung: `src/components/Shell.tsx`
- Cặp địa chỉ Việt/Anh, canonical và hreflang: `src/lib/i18n.ts`. Thêm trang hoặc bài viết thì thêm cặp địa chỉ ở đây
- Nội dung trang chủ (cả hai ngôn ngữ): `src/views/HomeView.tsx`; danh sách ứng dụng ở chân trang: `PRODUCTS` trong `src/lib/site.ts`
- Móc treo 3D (three.js): `src/scene`; vật thể trong `products.ts`, dây và chuyển động trong `charms.ts`
- Hình trong `public/`: tranh từ mẫu thiệp Wedly, ảnh chụp Polyglot và EZ Sport
- Bài viết: `src/content/posts.vi.ts` và `posts.en.ts`, mỗi bài có đủ hai bản (tự vào sitemap)
- `public/ads.txt` dùng chung cho mọi subdomain, **không được xóa**
- `next.config.ts` chuyển các đường dẫn cũ của Wedly sang `wedly.linking-labs.site`, **không được xóa**. Riêng `/en` giờ là bản tiếng Anh của trang này; chỉ `/en/templates` còn chuyển sang Wedly
- Google Analytics chỉ chạy khi có `NEXT_PUBLIC_GA_MEASUREMENT_ID` và khách đã đồng ý
- Sửa trang quyền riêng tư trước khi bật quảng cáo hoặc thêm biểu mẫu
