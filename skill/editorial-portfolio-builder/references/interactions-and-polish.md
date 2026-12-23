# Tương tác Đặc trưng (Chọn lọc theo Cá tính)

Mỗi portfolio chỉ nên chọn **2–3 tương tác đinh** phù hợp nhất với phong cách đã chốt trong `docs/` — tránh nhồi nhét mọi hiệu ứng vào cùng một trang khiến web nặng nề hoặc mất cá tính riêng.

## 1. Bảng Chọn Tương tác theo Phong cách

| Nhóm phong cách | Tương tác phù hợp | Không nên lạm dụng |
| :--- | :--- | :--- |
| **Tối giản / Kỹ thuật / Nghiên cứu** | • Lọc dự án theo danh mục/tag<br>• Nút sao chép email nhanh (toast phản hồi)<br>• Bento card spotlight theo chuột tinh tế<br>• Thanh mục lục sidebar tự highlight mục đang đọc | Không nên dùng intro bay bướm, icon trái tim/nơ bay hay thẻ ảnh xoay nghiêng |
| **Editorial / Tạp chí / Học thuật nhẹ nhàng** | • Màn hình Intro ngắn (~0.7s–1.2s) trượt lên mở trang<br>• Scroll reveal theo section kèm tua ngược hoặc stagger nhẹ<br>• Timeline có tiêu đề đứng im (`lg:sticky`) + đường chỉ chạy<br>• Dải chuyển section uốn cong hoặc hairline | Tránh hiệu ứng nhấp nháy gắt hoặc màu neon |
| **Sáng tạo / Cá nhân hóa cao / Playful** | • Chồng thẻ ảnh bấm/kéo lật vòng ở Hero<br>• Nền có họa tiết theo sở thích né nhẹ theo chuột<br>• Modal `<dialog>` xem chi tiết tác phẩm/ảnh<br>• Chuyển từng thẻ kèm nút Trước/Next trên điện thoại | Tránh để họa tiết che chữ hoặc làm khó thao tác cuộn dọc trên mobile |

## 2. Nguyên tắc Kỹ thuật cho Mọi Tương tác

1. **Chống FOUC khi dùng Intro Splash:** Nếu `docs/` chọn có Intro, đặt markup `#intro-splash` + critical CSS ngay trong `index.html`, và gỡ khỏi DOM ngay khi xong hoặc khi `prefers-reduced-motion: reduce`.
2. **Scroll Reveal & Sticky an toàn:**
   - Khi dùng `position: sticky` (như cột tiêu đề ở Journey hoặc Sidebar cố định), chỉ dùng `overflow-x: clip` trên cha — không dùng `overflow: hidden`.
   - Nếu có nhiều kiểu reveal theo từng section, dùng `:not(.is-visible)` trên selector trạng thái ẩn để `.is-visible` luôn thắng về độ ưu tiên CSS.
3. **Kéo thả & Mobile Touch:**
   - Luôn đặt `touch-action: pan-y` cho vùng kéo ngang (card stack / slider) để không chặn cuộn dọc trang trên điện thoại.
   - Luôn hỗ trợ thao tác bàn phím (`Enter`, `Space`, `ArrowLeft/Right`, `Escape`) và `focus-visible` rõ nét.
4. **Hiệu năng & Pin:**
   - Chỉ animate `transform` và `opacity`.
   - Mọi hiệu ứng theo chuột bằng `requestAnimationFrame` phải tự dừng vòng lặp khi các giá trị đã ổn định.
5. **Chế độ giảm chuyển động (`prefers-reduced-motion: reduce`):**
   - Tất cả phần tử nội dung phải hiển thị đầy đủ tĩnh (`opacity: 1; transform: none;`) và mọi tương tác lật/chuyển vẫn hoạt động tức thì không cần animation.
