# Mẫu CSS Nền Tảng (Tailwind CSS v4)

Dùng các mẫu này làm khung chuẩn và thay đổi giá trị trong `@theme` theo bảng màu & font đã chọn cho người dùng.

## 1. `src/style.css`

```css
@import "tailwindcss";
@import "./css/components.css";
@import "./css/animations.css";

@theme {
  /* Thay đổi bộ token này theo preset phong cách của từng người dùng */
  --color-blush: #F6E5EA;
  --color-dusty-rose: #E8B7C4;
  --color-rose: #D58FA1;
  --color-ivory: #FFF9F5;
  --color-terracotta: #BD765F;
  --color-burgundy: #874B45;
  --color-text: #514744;
  --color-muted: #8B7B76;
  --color-border: #E9DDD6;

  --font-display: "Playfair Display", Georgia, serif;
  --font-body: "Be Vietnam Pro", system-ui, -apple-system, sans-serif;
}

@layer base {
  html {
    scroll-padding-top: 90px;
  }

  @media (prefers-reduced-motion: no-preference) {
    html {
      scroll-behavior: smooth;
    }
  }

  body {
    margin: 0;
    background-color: var(--color-ivory);
    color: var(--color-text);
    font-family: var(--font-body);
    font-size: 1rem;
    line-height: 1.7;
    -webkit-font-smoothing: antialiased;
    overflow-x: clip;
    /* Tùy chọn nếu có tương tác kéo thẻ/lật ảnh trên trang */
    user-select: none;
    -webkit-user-select: none;
  }

  img {
    -webkit-user-drag: none;
  }

  h1,
  h2,
  h3 {
    font-family: var(--font-display);
    color: var(--color-burgundy);
    line-height: 1.2;
  }

  :where(a:any-link, button, summary, [tabindex]):focus-visible {
    outline: 3px solid var(--color-burgundy);
    outline-offset: 3px;
  }
}

.visually-hidden:where(:not(:focus-within, :active)) {
  position: absolute !important;
  clip-path: inset(50%) !important;
  overflow: hidden !important;
  width: 1px !important;
  height: 1px !important;
  margin: -1px !important;
  padding: 0 !important;
  border: 0 !important;
  white-space: nowrap !important;
}
```

## 2. Quy tắc `@layer components` quan trọng trong `src/css/components.css`

- Đặt `.editorial-split`, `.editorial-media-frame`, `.hero-deck` bên trong `@layer components { ... }` để các utility của Tailwind (`items-start`, `lg:sticky`, `h-auto`, `object-center`) luôn có độ ưu tiên cao hơn.
- Dùng `overflow-x: clip` (không dùng `overflow: hidden`) trên `body` và `.section-shell` để giữ `position: sticky` hoạt động bình thường.
- Dùng `min-height: calc(100svh - 72px)` cho `.section-shell--hero` để Hero luôn phủ kín màn hình đầu tiên.

## 3. Quy tắc `animations.css`

- Luôn bật trạng thái ẩn `[data-reveal]` thông qua class `.js-motion` trên `<html>` và gói trong `@media (prefers-reduced-motion: no-preference)`.
- Khi kết hợp nhiều kiểu xuất hiện theo section, viết selector trạng thái ẩn dạng:
  `.js-motion section[data-reveal-style="split"]:not(.is-visible) ...`
  để không bị xung đột độ ưu tiên CSS với `.is-visible`.
- Trong `@media (prefers-reduced-motion: reduce)`, ép hiển thị tĩnh đầy đủ (`opacity: 1; transform: none;`) cho các thành phần reveal và timeline.
