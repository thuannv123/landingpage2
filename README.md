# Landing Page 2

Landing page cho một khoá học mới, dựng từ cùng giao diện với trang
"Lớp Bồi dưỡng Nghiệp vụ Livestream" (dự án `Landing-Page`).

> Nội dung hiện tại vẫn là của khoá Livestream, dùng làm khung. Sẽ được thay khi có nội dung khoá học mới.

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
