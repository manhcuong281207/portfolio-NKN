# Cá nhân hóa Thiết kế & Đa dạng hóa Phong cách

Mỗi trang portfolio được tạo ra **phải mang bản sắc riêng** của chủ nhân — khác biệt về **ngữ pháp bố cục**, **bố cục Hero**, **nhịp phân tách giữa các phần**, **bảng màu**, **font chữ** và **tương tác đặc trưng**. Tuyệt đối không đóng khung mọi dự án vào cùng một khuôn mẫu.

## 1. Năm Trục Khác biệt hóa Thiết kế (Design Differentiation Axes)

Khi đề xuất 2–3 phương án ở Pha 2, hãy phối hợp khác nhau trên cả 5 trục này để các phương án thực sự tách biệt:

| Trục | Các lựa chọn đa dạng |
| :--- | :--- |
| **A. Ngữ pháp bố cục tổng thể** | 1. **Bento Modular Grid** (ô vuông/chữ nhật bất đối xứng hiện đại)<br>2. **Fixed Left Sidebar + Scrolling Canvas** (cột trái cố định tên/mục lục, cột phải cuộn nội dung)<br>3. **Swiss Typographic Grid** (đường kẻ mảnh, chỉ số `01 / 02`, khoảng trắng kiến trúc)<br>4. **Editorial Magazine Split** (chia 2 cột so le linh hoạt)<br>5. **Full-Bleed Gallery** (khung ảnh/tác phẩm cỡ lớn, ít viền)<br>6. **Centered Essay / Journal** (1 cột đọc sâu ở giữa kèm thẻ ảnh phá khung) |
| **B. Kiểu Hero mở đầu** | • **Typography Poster** (tiêu đề cực lớn, ảnh nằm gọn trong badge/thẻ nhỏ)<br>• **Split 50/50 Full-Bleed** (nửa màn hình chữ, nửa màn hình ảnh tràn mép)<br>• **Bento Intro Mosaic** (gồm ô tên, ô ảnh, ô vị trí, ô nhanh kỹ năng/status)<br>• **Floating Portrait Card Stack** (chồng thẻ ảnh tương tác)<br>• **Minimal Editorial Header** (chân dung tròn/oval nhỏ gọn + quote + danh sách mục) |
| **C. Kiểu chuyển tiếp giữa các phần** | • Đường kẻ **1px hairline** kiểu kiến trúc kèm chỉ mục `01 / 02`<br>• **Đổi tương phản khối sáng ↔ tối** (Light section ↔ Dark section)<br>• **Vát chéo nhẹ hoặc góc bo lớn** (`rounded-t-[36px]` trượt chồng lên section trước)<br>• **Khoảng trắng thoáng hoàn toàn** (chỉ tách bằng khoảng cách và tiêu đề chương)<br>• **Dải sóng cong hữu cơ** (cho phong cách mềm mại/thiên nhiên/nữ tính) |
| **D. Bảng màu & Nhiệt độ** | • **Light Warm Paper** (Ivory, Cream, Terracotta, Espresso)<br>• **Light Crisp Architectural** (Off-White, Cool Gray, Cobalt, Ink)<br>• **Dark Atmospheric Tech** (Obsidian `#0B0F17`, Slate `#131A26`, Mint/Cyan/Amber dịu, Text `#E2E8F0`)<br>• **Earthy Organic** (Sand, Sage, Olive, Forest)<br>• **High-Contrast Monochrome + 1 Accent** (Trắng/Đen mực + Đỏ son hoặc Xanh cobalt)<br>• **Soft Pastel Editorial** (Blush, Lilac, Sky hoặc Butter Yellow dịu) |
| **E. Cặp Font & Nhịp chữ** | • **Editorial Serif + Humanist Sans:** `Playfair Display` + `Be Vietnam Pro` / `Cormorant Garamond` + `Plus Jakarta Sans`<br>• **Tech Geometric:** `Space Grotesk` + `Inter` (+ `JetBrains Mono` cho tag/chỉ số)<br>• **Warm Literary:** `Fraunces` hoặc `Lora` + `Be Vietnam Pro`<br>• **Crisp Swiss:** `Syne` hoặc `Instrument Sans` + `Inter` |

## 2. Một số Archetype Tham khảo (Chỉ làm điểm tựa, luôn biến tấu theo người dùng)

| Chân dung chủ nhân | Bố cục & Hero gợi ý | Bảng màu & Font | Chuyển tiếp & Tương tác |
| :--- | :--- | :--- | :--- |
| **Kỹ sư phần mềm / AI / Data** | **Fixed Sidebar + Bento Projects**, Hero kiểu Typography + thẻ code/trạng thái | Dark Slate (`#0D1117`, `#161B22`, Cyan `#38BDF8`, Text `#E6EDF3`) + `Space Grotesk` + `JetBrains Mono` | Hairline 1px; lọc dự án theo tag, nút copy email, spotlight chuột nhẹ trên Bento card |
| **Sinh viên Luật / Xã hội / Sư phạm** | **Editorial Magazine** hoặc **Centered Journal**, Hero chia 2 cột thanh lịch | Warm Ivory + Blush/Burgundy hoặc Navy + Brass + `Playfair Display` + `Be Vietnam Pro` | Sóng mềm hoặc hairline mảnh; timeline đường chỉ chạy, section reveal dịu |
| **Designer / Kiến trúc / Nhiếp ảnh** | **Full-Bleed Gallery + Swiss Grid**, Hero ảnh lớn tràn mép hoặc lưới tác phẩm | Alabaster `#FAF7F2`, Espresso `#261F1C`, Burnt Sienna `#B85D3B` + `Cormorant Garamond` + `Plus Jakarta Sans` | Khoảng trắng rộng + bo góc sắc; `<dialog>` lightbox xem ảnh/case study, hover preview |
| **Y khoa / Tâm lý / Môi trường** | **Split Sticky Index + Clean Cards**, Hero tối giản thư thái | Cream `#F9FBF7`, Sage `#A8C3A4`, Forest `#26412B` + `Lora` + `Be Vietnam Pro` | Góc bo mềm `rounded-t-3xl` chồng tầng; thanh tiến trình đọc, thẻ nghiên cứu gọn |
| **Kinh tế / Marketing / Product** | **Asymmetric Grid + Impact Metrics**, Hero 2 cột kèm thẻ điểm nhấn số liệu/thành tựu thật | Crisp White `#FFFFFF`, Warm Sand `#F4EFE6`, Deep Navy `#16243E`, Amber `#C47F2C` + `DM Serif Display` + `Plus Jakarta Sans` | Đổi nền sáng ↔ navy đậm ở phần Projects/Contact; tab chuyển đổi giữa nhóm dự án |

## 3. Quy tắc Chuyển hóa Sở thích Cá nhân

Khi người dùng chia sẻ sở thích (ví dụ: *thích bầu trời đêm, thích cà phê, thích mèo, thích anime tối giản, thích nhạc jazz, thích cây xanh*):
1. Rút ra **2–3 sắc độ chính** từ sở thích đó nhưng giảm độ chói để đọc lâu không mỏi mắt.
2. Tạo **họa tiết SVG tối giản riêng** (ví dụ: hạt cà phê/tách nhỏ, vầng trăng/chòm sao mảnh, chiếc lá, nơ nhỏ, ký hiệu nốt nhạc...) đặt tinh tế ở 1–2 vị trí chiến lược, tuyệt đối giữ nội dung học thuật/chuyên môn làm trung tâm.
3. Không bao giờ lấy nguyên bảng màu hoặc họa tiết của một người khác áp sang người mới nếu họ không có cùng gu.
