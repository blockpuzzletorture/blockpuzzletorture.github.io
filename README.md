# blockpuzzletorture.github.io

## Cách đưa lên GitHub Pages
1. Tạo tài khoản/organization GitHub tên **blockpuzzletorture** (nếu chưa có).
2. Tạo repo tên đúng **blockpuzzletorture.github.io** (Public).
3. Upload TOÀN BỘ file trong thư mục này vào gốc repo (giữ nguyên thư mục con, kể cả file `.nojekyll`).
4. Settings → Pages → Source: Deploy from a branch → `main` / root. Vài phút sau site chạy ở https://blockpuzzletorture.github.io/

## Cấu trúc
- `index.html` — trang chủ: game Block Puzzle (iframe game gốc của Hyeomgyu) + bài 600 từ + FAQ (có schema FAQPage).
- `block-blast-3d/`, `bricky-blast/`, `tetrix-online/`, `catdoku/`, `shady-cats/` — 5 trang game con, iframe `https://azgames.io/<slug>.embed`.
- `assets/css/style.css` — màu và kích thước ở `:root`.
- `assets/js/main.js` — bấm Play mới tải iframe, nút Share, Fullscreen, menu mobile.
- `assets/img/` — logo/favicon (svg, 32, 180, 512), ảnh chia sẻ `og.jpg` 1200×630, ảnh thumbnail game chính.
- `robots.txt`, `sitemap.xml`, `404.html`.

## Thêm game mới
Copy một thư mục game con, đổi tên thư mục, title, meta, canonical, iframe, ảnh và nội dung; nhớ thêm vào `sitemap.xml` và menu.

## Lưu ý
- Ảnh thumbnail 5 game con đang lấy trực tiếp từ azgames.io (`/upload/imgs/...`).
- Chưa gắn GA4/GSC. Muốn gắn thì dán mã ngay sau `<head>` ở mọi file HTML.
