# Landing Page 2 — Khoá học Video AI · TVC AI · Phim AI

Landing page cho 3 khoá sản xuất nội dung AI của VTV Nam Bộ (VSCN), dựng từ cùng giao diện với trang
"Lớp Bồi dưỡng Nghiệp vụ Livestream" (dự án `Landing-Page`).

Nội dung theo Google Doc "LandingPage_KhoaHoc_VideoAI_TVCAI_FilmAI_VTVNamBo". Các mục đánh dấu `// ⚑`
trong `lib/content.ts` đang chờ xác nhận.

## Chạy thử

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # kiểm tra build production
```

## Sửa nội dung ở đâu

- `lib/content.ts`: toàn bộ chữ trên trang (tiêu đề, quyền lợi, học phí, hỏi đáp, link đăng ký, hotline…).
- `public/images/`: hình ảnh và logo.
- `app/layout.tsx`: tiêu đề tab, mô tả SEO, ảnh chia sẻ.
- `app/page.tsx`: thứ tự các mục trên trang.

## Biến môi trường

`NEXT_PUBLIC_SITE_URL`: tên miền thật của trang (ví dụ `https://ten-mien.vn`), dùng cho ảnh xem trước khi chia sẻ link và SEO.
