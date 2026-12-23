# Template Đặc tả Dự án Portfolio (`docs/<concept-slug>-project-spec.md`)

Dùng khung tài liệu này để chốt toàn bộ thiết kế cá nhân hóa vào `docs/` trước khi bắt đầu vibe coding. Mọi mục đều phải phản ánh đúng con người, ngành nghề và gu thẩm mỹ của chủ nhân — không sao chép rập khuôn từ dự án khác.

```markdown
# <Tên Concept Portfolio>

## Đặc tả dự án Portfolio cá nhân -- tài liệu dành cho AI Vibe Coding

**Phiên bản:** 1.0
**Loại dự án:** Website Portfolio cá nhân tĩnh
**Chủ sở hữu:** <Họ tên / Ngành / Vai trò / Đơn vị>
**Stack:** HTML5, Tailwind CSS v4, Vanilla JavaScript (ES Modules), Vite
**Backend / Database:** Không sử dụng

---

## 1. Tổng quan
### 1.1. Concept & Câu chuyện
<Tên concept + tagline + thông điệp cốt lõi thể hiện cá tính chủ nhân>

### 1.2. Mục tiêu & Đối tượng người xem
<Ai sẽ xem trang này (giảng viên, nhà tuyển dụng, khách hàng...)? Trang cần truyền tải điều gì?>

### 1.3. Phạm vi & Quy tắc nội dung
- Dữ liệu thật đã có: <liệt kê thông tin/ảnh thật bắt buộc phải chính xác>
- Dữ liệu mẫu / tự tạo: <ghi rõ phần nào dùng placeholder [Mẫu] hoặc AI viết phù hợp>
- Không backend, không form giả; liên hệ qua mailto:/tel:/link thật.

---

## 2. Nhận diện & Phong cách thiết kế
### 2.1. Thẩm mỹ & Ngôn ngữ hình ảnh
<Mô tả phong cách riêng: tối giản kỹ thuật, tạp chí cổ điển, bento hiện đại, gallery nhiếp ảnh, nhật ký thảo mộc...>
### 2.2. Nguồn cảm hứng & Micro-motifs (nếu có)
<Cách chuyển hóa sở thích cá nhân thành chi tiết tinh tế mà không lấn át nội dung>
### 2.3. Quy tắc hình ảnh & Ngôn ngữ
<Tỷ lệ ảnh, tông màu ảnh, cách dùng tiếng Việt / tiếng Anh cho menu, eyebrow, tiêu đề, nội dung>

---

## 3. Design System
### 3.1. Bảng màu (`@theme` tokens)
| Token | Hex | Vai trò |
| :--- | :--- | :--- |
| `bg` | `#...` | Nền chính |
| `surface` | `#...` | Nền xen kẽ / card |
| `accent` | `#...` | Điểm nhấn chính |
| `accent-soft` | `#...` | Tag, badge, hover nhẹ |
| `heading` | `#...` | Tiêu đề |
| `text` | `#...` | Nội dung chính |
| `muted` | `#...` | Phụ đề, caption |
| `border` | `#...` | Viền, đường chia |

### 3.2. Typography & Tỷ lệ chữ
<Cặp Google Fonts, kích thước Desktop/Mobile cho H1, H2, H3, Body, Nav, Caption>

### 3.3. Ngữ pháp Bố cục (Layout Grammar)
<Chọn kiến trúc bố cục đặc trưng cho site này: Bento Grid / Fixed Sidebar / Swiss Grid / Editorial Split / Gallery / Single Column, khoảng cách section, độ bo góc, cách phân tách section (hairline, bước nhảy tương phản, vát chéo, sóng mềm...)>

---

## 4. Kiến trúc dữ liệu (`src/js/data/`)
<Danh sách các file data theo từng section của site này, đảm bảo 100% chữ, nhãn và ảnh đều nằm trong data>

---

## 5. Sitemap & Thiết kế chi tiết từng Section
<Liệt kê đúng thứ tự section của chủ nhân kèm ID, kiểu bố cục riêng của từng phần, nội dung cần có và cách xử lý khi thiếu dữ liệu>

---

## 6. Tương tác & Chuyển động (Signature Interactions)
<Chỉ chọn 2–3 tương tác phù hợp nhất với cá tính chủ nhân; ghi rõ quy tắc prefers-reduced-motion và keyboard accessibility>

---

## 7. Responsive & Accessibility
<Breakpoints Mobile / Tablet / Desktop, target size >= 44px, contrast, semantic landmarks, alt text>

---

## 8. Công nghệ & Cấu trúc thư mục
<HTML5, Tailwind v4 @theme, Vanilla ES Modules, Vite, cấu trúc src/js/{data,sections,components,utils}>

---

## 9. Lộ trình triển khai (Sprints 1–5)
- Sprint 1: Foundation & Data Layer
- Sprint 2: Hero & Identity
- Sprint 3: Main Content Sections
- Sprint 4: Signature Interactions & Responsive Polish
- Sprint 5: Content Finalization, Build Verification & Deployment

---

## 10. Checklist nghiệm thu
<Danh sách kiểm tra Nội dung, Data Architecture, Design, Functionality, Responsive & Build>
```
