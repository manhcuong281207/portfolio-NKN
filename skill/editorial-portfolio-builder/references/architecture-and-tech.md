# Kiến trúc dự án & Quy chuẩn kỹ thuật

Tài liệu này mô tả kiến trúc cốt lõi để mọi portfolio sinh ra từ skill đều nhẹ, dễ bảo trì, tải nhanh và dễ mở rộng.

## 1. Tech Stack chuẩn

- **Markup:** HTML5 semantic (`header`, `nav`, `main`, `section`, `footer`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + CSS thuần theo `@theme` và `@layer components`
- **Logic:** Vanilla JavaScript (ES Modules), tuyệt đối không cài React/Vue/jQuery hay thư viện animation nặng
- **Build & Dev:** Vite
- **Icons:** Inline SVG thống nhất qua helper `createIcon()` (tạo bằng `document.createElementNS`, không dùng `innerHTML`)
- **Hosting:** Tĩnh hoàn toàn (GitHub Pages / Vercel / Cloudflare Pages)

## 2. Cấu trúc thư mục chuẩn

```text
<project-root>/
├── .github/workflows/deploy.yml   # Tự động build & deploy GitHub Pages
├── public/                        # Favicon hoặc file tĩnh dùng đường dẫn gốc "/"
├── src/
│   ├── assets/                    # Ảnh chân dung, logo, minh chứng bài tập/dự án (import qua ES module)
│   ├── css/
│   │   ├── components.css         # Container, section surface, nút, card, seam, editorial-split
│   │   └── animations.css         # Keyframes, scroll-reveal, reduced-motion
│   ├── js/
│   │   ├── main.js                # Điểm khởi chạy: initIntro, navbar, sections, seams, observers
│   │   ├── components/            # Thành phần dùng chung (intro, navbar, footer, back-to-top, scroll-progress)
│   │   ├── sections/              # Render từng section (hero, about, skills, journey, projects, ...)
│   │   ├── data/                  # 100% nội dung, nhãn nút, ảnh, thông tin liên hệ tách riêng theo phần
│   │   └── utils/                 # dom.js, observer.js, scroll.js
│   └── style.css                  # @import tailwindcss + @theme tokens + base styles
├── index.html                     # Shell HTML + critical CSS + <link stylesheet> + <script module>
├── package.json
└── vite.config.js
```

## 3. Quy tắc tách Data 100%

1. **Một phần = một file data (hoặc cụm Profile = Hero + About):**
   Mọi tiêu đề (`title`), tiêu đề nhỏ (`eyebrow`), mô tả (`subtitle`), nội dung đoạn văn, nhãn nút, thông báo trống (`emptyHint`), tên trạng thái (`Coming Soon` / `Đã hoàn thành`), và đường dẫn ảnh (`import ... from "../../assets/..."`) phải nằm trong `src/js/data/*.js`.
2. **File section chỉ làm nhiệm vụ render:**
   Kiểm tra phần tử mount tồn tại → `clearElement(node)` → dựng DOM an toàn qua `el()` (`createElement` + `textContent`) → kiểm tra URL an toàn qua `isSafeUrl()` trước khi gắn `href`/`src`.
3. **Xử lý trường rỗng thông minh:**
   - Email, SĐT, hoặc social link để `""` → tự ẩn khỏi giao diện.
   - `detailUrl` của dự án/bài tập để `""` → không tạo nút giả hoặc link chết `#`; hiển thị ghi chú trạng thái.
   - Ảnh của section hoặc bài tập để `""` → ẩn `<img>`, dùng khung minh họa nhẹ hoặc ẩn khối ảnh.

## 4. Tối ưu hiển thị & hiệu năng

- **Chống chớp trang trắng / FOUC:**
  - Khai báo `<link rel="stylesheet" href="/src/style.css" />` và `<script type="module" src="/src/js/main.js"></script>` ngay trong `<head>` của `index.html`.
  - Nhúng critical CSS tối thiểu trong `<head>` (`body` background, `.visually-hidden`, và `#intro-splash` nếu bật intro).
  - Gắn sẵn `is-visible` cho `#home` trong HTML để Hero hiện ngay khi trang sẵn sàng.
- **Tối ưu ảnh (LCP & Lazy Loading):**
  - Ảnh chính trên cùng của Hero: đặt `fetchpriority="high"` và `decoding="async"` (KHÔNG đặt `loading="lazy"`).
  - Ảnh dưới màn hình đầu tiên (About, Journey, Projects, Contact...): đặt `loading="lazy"` và `decoding="async"` (KHÔNG thêm `fetchpriority="low"`).
- **Tránh xung đột CSS Layer với Tailwind v4:**
  - Luôn bọc các class layout/card tùy chỉnh (`.editorial-split`, `.editorial-media-frame`, `.hero-deck__card`) trong `@layer components { ... }` để các utility của Tailwind (`items-start`, `lg:sticky`, `h-auto`, `m-0`, `gap-*`) luôn ghi đè được khi cần.
  - Dùng `flex flex-col gap-*` thay cho `space-y-*` nếu phần tử con có `m-0` (ví dụ `<blockquote>`).
- **Tôn trọng cấu hình người dùng:**
  - Kiểm tra `prefers-reduced-motion: reduce` cả trong CSS (`@media`) lẫn JS (`prefersReducedMotion()`). Không dùng `animation-duration: 0.01ms !important` toàn cục vì có thể làm giật animation ngắn; hãy kiểm soát theo từng hiệu ứng.

## 5. Cấu hình Vite & Deploy GitHub Pages

Trong `vite.config.js`, dùng `base` động để chạy local ở `/` và build production ở `/<repo-name>/`:

```js
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/<repo-name>/" : "/",
  plugins: [tailwindcss()],
}));
```

Khi dùng `GitHub Pages`, tạo `.github/workflows/deploy.yml` build `dist/` bằng `actions/upload-pages-artifact` + `actions/deploy-pages` và nhắc chủ sở hữu đổi **Settings → Pages → Source** thành **GitHub Actions**.
