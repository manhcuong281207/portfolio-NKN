# Thiết kế Bố cục & Tổ chức Các Phần theo Từng Cá nhân

Không ép mọi portfolio vào cùng một số lượng phần hoặc cùng một cách chia cột. Mỗi trang web cần được sắp xếp cấu trúc riêng dựa trên câu chuyện và dữ liệu của chủ nhân.

## 1. Thư viện Bố cục Thành phần (Layout Patterns)

Có thể kết hợp nhiều kiểu bố cục khác nhau ngay trong cùng một website để tạo nhịp điệu thị giác:

- **Bento Grid (`.bento-grid`):** Các ô kích thước `1×1`, `2×1`, `1×2` trên lưới 12 cột — lý tưởng cho Hero tổng hợp, About Me hoặc Skills.
- **Fixed Sidebar + Main Stream:** Bên trái cố định (`lg:sticky`) tên, vai trò, mục lục và liên hệ nhanh; bên phải là dòng nội dung chính cuộn dọc.
- **Swiss Index List:** Danh sách đánh số `01`, `02`, `03` với đường kẻ `1px` phân hàng ngang rõ nét — cực hợp cho Experience, Publications hoặc Awards.
- **Editorial Split (`.editorial-split`):** Chia 2 cột linh hoạt (`6/6`, `7/5`, `5/7`), có thể giữ cố định một chiều hoặc đảo chiều có chủ đích ở 1–2 section nổi bật (dùng `.editorial-split--reversed`), luôn giữ `.editorial-split__content` trước `.editorial-split__media` trong DOM để mobile đọc tiêu đề trước.
- **Gallery Grid / Masonry:** Thẻ ảnh tỷ lệ lớn (`4:3`, `16:10`, `4:5`) kèm bộ lọc theo chủ đề hoặc modal xem chi tiết (`<dialog>`).
- **Timeline Dọc / Ngang:** Trình bày mốc thời gian học tập/nghề nghiệp, có thể kết hợp cột tiêu đề `lg:sticky` và đường chỉ chạy theo cuộn.

## 2. Tự do Thêm, Bớt và Sắp xếp Các Phần

Ngoài các phần cơ bản (`Hero`, `About`, `Skills`, `Projects`, `Contact`), AI nên chủ động gợi ý các phần mang dấu ấn cá nhân phù hợp với ngành của người dùng:
- **Sinh viên / Học thuật:** *Academic Projects / Assignments*, *Research & Essays*, *Coursework Reflection*, *Goals*.
- **Lập trình viên / Kỹ sư:** *Featured Engineering*, *Tech Stack*, *Open Source / Experiments*, *Writing / Notes*.
- **Designer / Sáng tạo:** *Selected Works*, *Design Process*, *Exhibitions / Lookbook*, *Tools & Craft*.
- **Hoạt động xã hội / Kinh doanh:** *Leadership & Volunteering*, *Case Studies*, *Achievements*, *Testimonials* (chỉ khi có trích dẫn thật).

**Quy tắc chung cho mọi cấu trúc phần:**
1. Luôn tách 100% chữ, tiêu đề, nhãn nút và đường dẫn ảnh ra `src/js/data/<section>.js`.
2. Không ghi cứng tổng số item vào text (ví dụ viết *"Các dự án tiêu biểu"* hoặc *"Bài tập học phần"* thay vì *"6 bài tập"*, để người dùng dễ thêm/bớt sau này; bộ đếm lấy động theo `array.length`).
3. Tên riêng và các badge ngắn dùng `whitespace-nowrap` để không bị ngắt chữ giữa chừng.
4. Ảnh dùng `object-fit: cover; object-position: center;` trong `@layer components` (hoặc tùy chỉnh `object-position` theo từng ảnh trong file data) để chủ thể không bị lệch.
