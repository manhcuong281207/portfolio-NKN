# Personalized Portfolio Studio Skill

Thư mục này chứa skill **`editorial-portfolio-builder`** dùng cho Antigravity IDE và các AI vibe coding để tạo ra **các trang portfolio cá nhân hóa sâu sắc**, dựa trên cùng một nền tảng kiến trúc sạch (**HTML5 + Tailwind CSS v4 + Vanilla JS ES Modules + Vite + 100% Data-driven**), nhưng **mỗi trang đều có thiết kế, bố cục, màu sắc và tương tác khác biệt**.

## Quy trình làm việc của Skill

1. **Khảo sát cá nhân:** Người dùng cung cấp thông tin, ngành/nghề, sở thích, gu màu sắc, phong cách và yêu cầu riêng.
2. **Đề xuất thiết kế đa dạng:** AI gợi ý 2–3 phương án thiết kế khác biệt rõ rệt (từ bố cục Bento, Sidebar cố định, Swiss Grid, Gallery đến Editorial Split...) phù hợp đúng cá nhân đó.
3. **Chốt bản đặc tả vào `docs/`:** Sau khi thống nhất, AI xuất bản đặc tả chi tiết vào `docs/<ten-concept>-project-spec.md` (tương tự file đặc tả trong thư mục [docs](../docs)).
4. **Vibe coding bám sát `docs/`:** Triển khai từng Sprint theo đúng thiết kế đã chốt, tách toàn bộ nội dung và ảnh ra `src/js/data/` để chủ sở hữu tự sửa dễ dàng.

## Cách cài đặt vào Antigravity IDE

### Dùng cho một dự án mới
Chép thư mục `editorial-portfolio-builder/` vào `.agents/skills/` ở gốc dự án đó:

```text
<du-an-moi>/
└── .agents/
    └── skills/
        └── editorial-portfolio-builder/
            ├── SKILL.md
            ├── references/
            └── resources/
```

### Dùng toàn cục cho mọi dự án trên máy
```bash
cp -r /home/nmc/data/portfolio-NKN/skill/editorial-portfolio-builder ~/.gemini/config/skills/
```
