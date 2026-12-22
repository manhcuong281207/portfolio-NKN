# Soft Pink Legal Journal

## Đặc tả dự án Portfolio cá nhân -- tài liệu dành cho AI Vibe Coding

**Phiên bản:** 1.0\
**Loại dự án:** Website Portfolio cá nhân tĩnh\
**Đối tượng:** Sinh viên ngành Luật\
**Stack:** HTML5, Tailwind CSS v4, Vanilla JavaScript (ES Modules),
Vite\
**Backend / Database:** Không sử dụng

------------------------------------------------------------------------

## 1. Tổng quan

### 1.1. Concept

**Soft Pink Legal Journal** -- *A gentle mind, a growing journey.*

Portfolio cá nhân dành cho sinh viên ngành Luật. Website giới thiệu chủ
nhân, mục tiêu học tập, kỹ năng, hành trình phát triển và tập hợp sáu
bài tập thành phần của học phần.

Website không nên giống một CV khô cứng. Hãy kể một câu chuyện ngắn về
chủ nhân: họ là ai, quan tâm điều gì, đã học được gì và muốn phát triển
theo hướng nào.

### 1.2. Mục tiêu

1.  Giới thiệu họ tên, ngành học, trường, sở thích và định hướng.
2.  Thể hiện kỹ năng học tập, tư duy, hợp tác và kỹ năng số.
3.  Trình bày hành trình học tập và trải nghiệm.
4.  Tập hợp sáu bài tập thành phần; nội dung chi tiết sẽ được bổ sung
    sau.
5.  Có phần tổng kết trải nghiệm, kiến thức và cảm nhận.
6.  Tạo website đẹp, dễ đọc, responsive, dễ cập nhật và có thể triển
    khai công khai.

### 1.3. Phạm vi

**Bao gồm:** website frontend tĩnh, dữ liệu tách riêng, điều hướng giữa
section, smooth scroll, scroll reveal, responsive, liên kết email/mạng
xã hội/tài liệu và triển khai GitHub Pages hoặc Vercel.

**Không bao gồm:** backend, database, đăng nhập, phân quyền, CMS, API
server hoặc form gửi dữ liệu đến máy chủ. Không tạo form giả vờ gửi
thành công. Nếu cần liên hệ, dùng email hoặc `mailto:`.

------------------------------------------------------------------------

## 2. Nhận diện và phong cách

### 2.1. Phong cách

**Elegant Feminine Editorial** -- thanh lịch, nhẹ nhàng, hiện đại, gợi
cảm giác tạp chí hoặc nhật ký học tập cá nhân.

Kết hợp: - **Feminine:** hồng pastel, nơ nhỏ, hoa, chi tiết mềm mại. -
**Editorial:** typography có cá tính, bố cục thoáng, tiêu đề nổi bật,
ảnh trình bày như ảnh tạp chí. - **Academic / Legal:** terracotta, đỏ
gạch và burgundy gợi liên tưởng đến kiến trúc, chất liệu và không khí
trang trọng của không gian pháp đình.

Cảm hứng Hello Kitty chỉ nên thể hiện qua màu sắc và chi tiết
nơ/ribbon/hoa/sticker tinh tế. Không biến website thành giao diện trẻ
em; không để hình nhân vật lớn lấn át nội dung học thuật.

### 2.2. Tính cách thương hiệu

-   Dịu dàng nhưng không trẻ con.
-   Thanh lịch nhưng không xa cách.
-   Có tính học thuật nhưng không khô cứng.
-   Cá nhân, gần gũi và chân thật.
-   Ưu tiên nội dung và khả năng đọc hơn trang trí.

### 2.3. Quy tắc hình ảnh

-   Ưu tiên ảnh chân dung thật của chủ nhân.
-   Ảnh Hero có ánh sáng tự nhiên, nền sáng/trung tính, tỷ lệ dọc.
-   Ảnh trang trí thống nhất tông ivory, blush pink, beige hoặc
    terracotta.
-   Hạn chế ảnh stock không liên quan.
-   Không dùng hình ảnh có bản quyền không rõ ràng.
-   Ảnh nội dung có `alt` phù hợp; ảnh trang trí dùng `alt=""`.

------------------------------------------------------------------------

## 3. Design System

### 3.1. Color palette

  Token          Hex         Vai trò
  -------------- ----------- ----------------------------------
  `blush`        `#F6E5EA`   Nền section/card hồng nhạt
  `dusty-rose`   `#E8B7C4`   Trang trí, nền phụ
  `rose`         `#D58FA1`   Hover, icon, điểm nhấn phụ
  `ivory`        `#FFF9F5`   Nền website chính
  `terracotta`   `#BD765F`   Điểm nhấn ấm, nhãn, chi tiết phụ
  `burgundy`     `#874B45`   Heading, CTA chính
  `text`         `#514744`   Nội dung chính
  `muted`        `#8B7B76`   Nội dung phụ
  `border`       `#E9DDD6`   Border, divider
  `white`        `#FFFFFF`   Card và vùng nội dung sáng

**Quy tắc màu:** - Nền chính: ivory; xen kẽ section bằng white và
blush. - Tiêu đề: burgundy; nội dung: text; caption: muted. - CTA chính:
nền burgundy, chữ trắng. - CTA phụ: nền blush hoặc nền trong suốt với
border terracotta. - Terracotta chỉ làm điểm nhấn, không phủ diện tích
lớn. - Không dùng rose/dusty-rose cho chữ nhỏ trên nền sáng nếu tương
phản không đủ. - Không tự ý thêm màu neon, màu bão hòa cao hoặc gradient
sặc sỡ.

### 3.2. Typography

-   **Playfair Display:** H1/H2/H3, quote và tiêu đề mang tính cảm xúc.
    Có thể dùng italic để nhấn một cụm từ. Không dùng cho paragraph dài.
-   **Be Vietnam Pro:** body, menu, button, label, metadata và nội dung
    tiếng Việt.

  Thành phần        Desktop     Mobile
  -------------- ---------- ----------
  Hero H1          60--68px   36--42px
  Section H2       38--44px   28--34px
  Card heading     20--24px   18--20px
  Body                 16px       15px
  Caption          12--14px   12--13px
  Navigation           14px       14px

Line-height: heading khoảng 1.15--1.25; body khoảng 1.65--1.8.

### 3.3. Layout và spacing

  Thuộc tính                  Giá trị tham chiếu
  ------------------------- --------------------
  Max content width                       1200px
  Desktop side padding                      48px
  Tablet side padding                       32px
  Mobile side padding                       20px
  Desktop section spacing              96--112px
  Tablet section spacing                72--88px
  Mobile section spacing                56--68px
  Card radius                           16--20px
  Button radius                            999px
  Input radius                              10px

Dùng container có max-width nhất quán. Nội dung không kéo dài toàn màn
hình. Giữ khoảng trắng đủ lớn nhưng tránh section quá loãng. Tránh căn
chỉnh bằng margin âm tùy tiện.

### 3.4. UI components

-   **Primary button:** burgundy background, white text, pill radius.
-   **Secondary button:** blush background hoặc border terracotta.
-   **Section heading:** eyebrow nhỏ + heading Playfair Display + mô tả
    ngắn + đường nhấn tùy chọn.
-   **Card:** nền white hoặc blush, border nhẹ, radius 16--20px.
-   **Tag/badge:** nền pastel, chữ burgundy/text.
-   **Icon:** nét đơn giản, cùng một phong cách.
-   **Decorations:** nơ, hoa, ribbon nhỏ; không cản thao tác hoặc che
    nội dung.

------------------------------------------------------------------------

## 4. Kiến trúc dữ liệu -- yêu cầu trọng tâm

### 4.1. Nguyên tắc data-driven

**Toàn bộ nội dung có thể thay đổi thường xuyên phải nằm trong các file
dữ liệu riêng.** Không viết tên, mô tả, kỹ năng, mốc thời gian, nội dung
bài tập, mục tiêu hoặc thông tin liên hệ rải rác trong file giao diện.

Dùng JavaScript ES Modules export object/array. Cấu trúc gần JSON để dễ
đọc, dễ chỉnh sửa và có thể chuyển sang JSON/API về sau.

Cấu trúc đề xuất:

``` text
src/js/data/
├── site.js
├── personal.js
├── skills.js
├── journey.js
├── projects.js
├── goals.js
├── reflection.js
└── navigation.js
```

  -----------------------------------------------------------------------
  File                                Trách nhiệm
  ----------------------------------- -----------------------------------
  `site.js`                           Tên website, tagline, copyright,
                                      metadata

  `personal.js`                       Họ tên, ngành học, trường, giới
                                      thiệu, sở thích, avatar, liên hệ

  `skills.js`                         Nhóm kỹ năng, mô tả, icon và danh
                                      sách kỹ năng

  `journey.js`                        Mốc thời gian, hoạt động, trải
                                      nghiệm, thành quả

  `projects.js`                       Sáu bài tập, mô tả, ảnh, link và
                                      trạng thái

  `goals.js`                          Mục tiêu học tập và phát triển

  `reflection.js`                     Cảm nhận, bài học, thách thức và
                                      kết luận

  `navigation.js`                     Nhãn menu, section ID và thứ tự
                                      điều hướng
  -----------------------------------------------------------------------

### 4.2. Ví dụ data modules

Các nội dung dưới đây là **placeholder minh họa**, không được xem là
thông tin thật của chủ website.

#### `site.js`

``` js
export const siteConfig = {
  siteName: "Personal Portfolio",
  tagline: "A gentle mind, a growing journey.",
  language: "vi",
  copyrightYear: 2026,
  author: "Tên chủ sở hữu",
};
```

#### `personal.js`

``` js
export const personalInfo = {
  fullName: "Nguyễn Văn A",
  displayName: "Văn A",
  title: "Sinh viên ngành Luật",
  university: "Tên trường đại học",
  major: "Luật",
  avatar: "/src/assets/images/avatar/profile.jpg",
  heroGreeting: "HELLO, NICE TO MEET YOU!",
  heroDescription:
    "Chào mừng bạn đến với không gian cá nhân, nơi mình chia sẻ hành trình học tập, kỹ năng và những mục tiêu đang hướng đến.",
  about: [
    "Đoạn giới thiệu cá nhân mẫu thứ nhất.",
    "Đoạn giới thiệu cá nhân mẫu thứ hai."
  ],
  interests: ["Đọc sách", "Tìm hiểu kiến thức mới", "Sáng tạo nội dung"],
  quote: "Every day is an opportunity to grow.",
  contact: {
    email: "example@email.com",
    phone: "",
    address: "Việt Nam"
  },
  socialLinks: [
    { label: "Facebook", url: "", icon: "facebook" },
    { label: "LinkedIn", url: "", icon: "linkedin" }
  ]
};
```

#### `skills.js`

``` js
export const skillGroups = [
  {
    id: "academic",
    title: "Academic Skills",
    description: "Kỹ năng phục vụ học tập và nghiên cứu.",
    icon: "book-open",
    skills: ["Tìm kiếm thông tin", "Đánh giá nguồn tin", "Nghiên cứu học thuật"]
  },
  {
    id: "thinking",
    title: "Thinking Skills",
    description: "Khả năng phân tích và xử lý vấn đề.",
    icon: "brain",
    skills: ["Tư duy phản biện", "Phân tích vấn đề", "Giải quyết vấn đề"]
  },
  {
    id: "collaboration",
    title: "Collaboration",
    description: "Kỹ năng làm việc và giao tiếp.",
    icon: "users",
    skills: ["Giao tiếp", "Làm việc nhóm", "Quản lý thời gian"]
  },
  {
    id: "digital",
    title: "Digital Skills",
    description: "Kỹ năng sử dụng công cụ và môi trường số.",
    icon: "laptop",
    skills: ["Công cụ văn phòng", "Công cụ AI", "Sáng tạo nội dung số"]
  }
];
```

#### `journey.js`

``` js
export const journeyItems = [
  {
    id: "journey-01",
    period: "2025 – Hiện tại",
    title: "Hành trình đại học",
    description: "Bắt đầu và phát triển hành trình học tập tại trường đại học.",
    highlights: [
      "Làm quen với môi trường học tập mới",
      "Phát triển kỹ năng tự học"
    ]
  }
];
```

#### `projects.js`

``` js
export const projects = [
  {
    id: "assignment-01",
    number: "01",
    title: "Máy tính và các thiết bị ngoại vi",
    category: "Bài tập 1",
    description: "Giới thiệu kiến thức về máy tính và thiết bị ngoại vi.",
    image: "",
    status: "coming-soon",
    detailUrl: "",
    evidence: []
  },
  {
    id: "assignment-02",
    number: "02",
    title: "Khai thác dữ liệu và thông tin",
    category: "Bài tập 2",
    description: "Trình bày quá trình tìm kiếm và đánh giá thông tin.",
    image: "",
    status: "coming-soon",
    detailUrl: "",
    evidence: []
  }
  // Khai báo tiếp đến assignment-06.
];
```

#### `goals.js`

``` js
export const goals = [
  {
    id: "academic-growth",
    title: "Academic Growth",
    description: "Phát triển kiến thức chuyên ngành và năng lực học thuật.",
    icon: "graduation-cap"
  },
  {
    id: "personal-development",
    title: "Personal Development",
    description: "Hoàn thiện tư duy, sự tự tin và khả năng tự học.",
    icon: "sprout"
  },
  {
    id: "digital-competence",
    title: "Digital Competence",
    description: "Sử dụng công nghệ số hiệu quả và có trách nhiệm.",
    icon: "monitor"
  }
];
```

#### `reflection.js`

``` js
export const reflection = {
  title: "What I Have Learned",
  introduction: "Đoạn tổng kết mẫu về trải nghiệm học phần.",
  learnings: [
    "Kiến thức và kỹ năng quan trọng đã học được.",
    "Cách áp dụng kiến thức vào học tập và cuộc sống."
  ],
  challenges: ["Những khó khăn đã gặp phải và cách khắc phục."],
  conclusion: "Đoạn kết luận và cảm nhận cá nhân."
};
```

#### `navigation.js`

``` js
export const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "Goals", href: "#goals" },
  { label: "Contact", href: "#contact" }
];
```

### 4.3. Cách sử dụng data

Section chỉ import data cần thiết. Ví dụ:

``` js
import { personalInfo } from "../data/personal.js";

export function renderHero() {
  const hero = document.querySelector("#home");
  if (!hero) return;

  // Render giao diện dựa trên personalInfo.
}
```

Quy tắc: 1. Nội dung nằm trong `src/js/data/`, không hard-code lặp lại
trong section. 2. Data và render logic phải tách biệt. 3. Mỗi item trong
danh sách có `id` ổn định. 4. Trường chưa có thông tin dùng `""` hoặc
`[]`; UI phải xử lý trường hợp thiếu. 5. Không hiển thị thành phần rỗng
như email hoặc social link không có URL. 6. Không bịa thông tin cá nhân,
giải thưởng, chứng chỉ, thành tích hoặc kinh nghiệm. 7. Dữ liệu mẫu phải
được đánh dấu rõ để chủ website thay thế. 8. Không lưu secret, mật khẩu
hoặc token trong frontend. 9. Đường dẫn asset phải phù hợp với Vite. Có
thể import asset từ module hoặc dùng `public/` với đường dẫn tuyệt đối;
phải kiểm tra production build. 10. Không dùng `innerHTML` với dữ liệu
không tin cậy. Ưu tiên `textContent`, `createElement` hoặc helper DOM an
toàn. 11. Khi đổi schema, cập nhật module render liên quan và kiểm thử.
12. Không tạo một file data khổng lồ nếu có thể chia theo domain nội
dung.

------------------------------------------------------------------------

## 5. Sitemap và bố cục

Website chính là một trang cuộn dọc (single-page portfolio), mỗi section
có ID riêng.

Thứ tự:

1.  Navbar
2.  Hero
3.  About Me
4.  My Skills
5.  My Journey
6.  Academic Projects
7.  My Goals
8.  Reflection & Contact
9.  Footer

### 5.1. Navbar

-   Desktop: wordmark/tên cá nhân bên trái; menu bên phải; CTA Contact
    tùy chọn.
-   Mobile: logo trái, hamburger phải, menu mở/đóng.
-   Sticky/fixed trên đầu trang.
-   Ở đầu trang: nền ivory trong hoặc nhẹ.
-   Khi cuộn: nền ivory có opacity và backdrop blur vừa phải.
-   Active menu cập nhật theo section đang xem.
-   Sau khi chọn mục trên mobile, menu tự đóng.
-   Anchor không được bị navbar che; dùng `scroll-padding-top` hoặc
    `scroll-margin-top`.

### 5.2. Hero -- ID `home`

Đây là khu vực tạo ấn tượng đầu tiên.

**Desktop:** layout hai cột; trái khoảng 52% chứa nội dung, phải khoảng
48% là ảnh chân dung lớn. Ảnh tỷ lệ dọc khoảng 4:5, bo góc 20--28px. Có
thể thêm nơ nhỏ ở góc ảnh nhưng không che khuôn mặt.

Nội dung: 1. Eyebrow: `HELLO, NICE TO MEET YOU!` 2. Tên cá nhân. 3. Danh
xưng: `A Law Student`. 4. Giới thiệu ngắn. 5. CTA `Explore My Journey`.
6. CTA phụ `About Me`. 7. Scroll indicator.

**Mobile:** xếp dọc; nội dung trước, ảnh sau; ảnh vẫn đủ lớn, không thu
nhỏ thành avatar.

### 5.3. About Me -- ID `about`

-   Desktop hai cột; một bên ảnh phụ, bên còn lại thông tin.
-   Giới thiệu họ tên, trường, ngành học, sở thích, tính cách/giá trị và
    quan điểm học tập.
-   Có thể thêm card `A few things I love`.
-   Có thể dùng quote lớn.
-   Văn phong tự nhiên, chân thật, tránh trình bày như biểu mẫu lý lịch
    khô cứng.

### 5.4. My Skills -- ID `skills`

Grid bốn nhóm: 1. Academic Skills: tìm kiếm, đánh giá thông tin, nghiên
cứu. 2. Thinking Skills: tư duy phản biện, phân tích, giải quyết vấn đề.
3. Collaboration: giao tiếp, làm việc nhóm, quản lý thời gian. 4.
Digital Skills: công cụ văn phòng, AI, sáng tạo nội dung số.

Mỗi card có icon, tên nhóm, mô tả và danh sách kỹ năng. Chỉ đưa kỹ năng
chủ nhân đã học hoặc có trải nghiệm. Không dùng phần trăm kỹ năng trang
trí nếu không có cơ sở đánh giá.

### 5.5. My Journey -- ID `journey`

Timeline dọc. Mỗi mốc có thời gian, tiêu đề, mô tả và highlights. Không
tạo mốc thời gian giả; placeholder phải được nhận diện rõ.

### 5.6. Academic Projects -- ID `projects`

Sáu bài tập theo yêu cầu học phần:

1.  Bài 1 -- Máy tính và các thiết bị ngoại vi.
2.  Bài 2 -- Khai thác dữ liệu và thông tin.
3.  Bài 3 -- Tổng quan về trí tuệ nhân tạo.
4.  Bài 4 -- Giao tiếp và hợp tác trong môi trường số.
5.  Bài 5 -- Sáng tạo nội dung số.
6.  Bài 6 -- An toàn và liêm chính học thuật trong môi trường số.

Mỗi card có số thứ tự, tên, mô tả, ảnh minh chứng, trạng thái và link
chi tiết nếu đã có. Phiên bản đầu có thể dùng `Coming Soon`; không tạo
sản phẩm, link hoặc kết quả giả. Thiết kế data để sau này thêm PDF, ảnh,
video hoặc trang chi tiết.

### 5.7. My Goals -- ID `goals`

Ba nhóm: - Academic Growth. - Personal Development. - Digital
Competence.

Mỗi card có icon, tiêu đề và mô tả cụ thể, mang tính cá nhân.

### 5.8. Reflection & Contact

Reflection: - Trải nghiệm thực hiện Portfolio. - Kiến thức/kỹ năng quan
trọng đã học. - Điểm tâm đắc. - Khó khăn và cách khắc phục. - Định hướng
tiếp theo.

Contact: - Email. - Mạng xã hội. - Liên kết phù hợp.

Không hiển thị trường liên hệ trống.

### 5.9. Footer

Tên cá nhân/wordmark, copyright, câu cảm ơn và liên kết quay về đầu
trang nếu phù hợp.

------------------------------------------------------------------------

## 6. Animation và tương tác

Nguyên tắc: chuyển động nhẹ, có mục đích, không gây phân tâm.

  Hiệu ứng              Thời gian tham chiếu Hành vi
  ------------------- ---------------------- ------------------------------
  Scroll reveal                   500--700ms Fade + translateY nhẹ
  Button hover                    150--250ms Đổi nền/màu, dịch chuyển nhẹ
  Card hover                      200--300ms Nâng 3--4px, shadow nhẹ
  Image hover                     300--450ms Scale nhẹ
  Navbar transition               200--300ms Đổi nền/blur
  Decorative float                     4--6s Chuyển động chậm, tùy chọn

Yêu cầu: - Dùng CSS transition/keyframes cho hiệu ứng đơn giản. - Dùng
`IntersectionObserver` cho scroll reveal. - Tránh cập nhật DOM quá nhiều
lần trong scroll handler. - Không cần thư viện animation nặng. - Dùng
`scroll-behavior: smooth` cho anchor. - Tôn trọng
`prefers-reduced-motion: reduce`. - Nội dung không được ẩn vĩnh viễn nếu
JavaScript/observer không hoạt động. - Có navbar anchor scroll, active
navigation, mobile menu, navbar scroll state, scroll reveal, hover/focus
states và back-to-top. - Scroll progress bar là tùy chọn, chỉ thêm nếu
không làm rối giao diện.

------------------------------------------------------------------------

## 7. Responsive và accessibility

### 7.1. Breakpoints tham chiếu

  Thiết bị   Chiều rộng
  ---------- -------------
  Mobile     dưới 768px
  Tablet     768--1023px
  Desktop    từ 1024px

### 7.2. Responsive

-   Không có horizontal overflow.
-   Hero chuyển từ hai cột sang một cột trên mobile.
-   Heading dùng kích thước linh hoạt.
-   Card grid giảm số cột theo viewport.
-   Navbar chuyển thành mobile menu.
-   Timeline không bị ép hẹp.
-   Ảnh dùng `object-fit: cover` và `object-position` phù hợp.
-   CTA có vùng chạm đủ lớn.
-   Mobile side padding khoảng 20px.

### 7.3. Accessibility

-   Dùng semantic HTML: `header`, `nav`, `main`, `section`, `footer`.
-   Mỗi section có heading hợp lý; chỉ một H1 chính.
-   Button dùng `<button>`, điều hướng dùng `<a>`.
-   Có `focus-visible` rõ ràng.
-   Ảnh nội dung có alt.
-   Kiểm tra contrast chữ/nền.
-   Menu có `aria-expanded`, `aria-controls` và accessible label.
-   Tôn trọng reduced motion.
-   Không chỉ dùng màu để biểu thị trạng thái.

------------------------------------------------------------------------

## 8. Công nghệ và cấu trúc thư mục

### 8.1. Stack

  Thành phần   Công nghệ
  ------------ ----------------------------------
  Markup       HTML5
  Styling      Tailwind CSS v4 + CSS tùy chỉnh
  Logic        Vanilla JavaScript
  Module       ES Modules
  Build tool   Vite
  Icon         Lucide hoặc SVG nhất quán
  Font         Playfair Display, Be Vietnam Pro
  Animation    CSS + IntersectionObserver
  Data         JavaScript modules
  Deploy       GitHub Pages hoặc Vercel

Không dùng React, Vue, Angular, backend hoặc database.

### 8.2. Cấu trúc thư mục đề xuất

``` text
portfolio/
├── public/
│   ├── favicon.png
│   └── ...
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── avatar/
│   │   │   ├── decorations/
│   │   │   └── projects/
│   │   ├── icons/
│   │   └── fonts/
│   ├── css/
│   │   ├── animations.css
│   │   └── components.css
│   ├── js/
│   │   ├── main.js
│   │   ├── components/
│   │   │   ├── navbar.js
│   │   │   ├── footer.js
│   │   │   ├── back-to-top.js
│   │   │   └── scroll-progress.js
│   │   ├── sections/
│   │   │   ├── hero.js
│   │   │   ├── about.js
│   │   │   ├── skills.js
│   │   │   ├── journey.js
│   │   │   ├── projects.js
│   │   │   ├── goals.js
│   │   │   └── reflection.js
│   │   ├── data/
│   │   │   ├── site.js
│   │   │   ├── personal.js
│   │   │   ├── skills.js
│   │   │   ├── journey.js
│   │   │   ├── projects.js
│   │   │   ├── goals.js
│   │   │   ├── reflection.js
│   │   │   └── navigation.js
│   │   └── utils/
│   │       ├── observer.js
│   │       ├── scroll.js
│   │       └── dom.js
│   ├── index.html
│   └── style.css
├── .gitignore
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

Có thể điều chỉnh cấu trúc theo hiện trạng repository, nhưng phải giữ
nguyên nguyên tắc tách data, render logic, component và style.

### 8.3. Quy tắc code

1.  Dùng JavaScript thuần và ES Modules.
2.  Không nhúng toàn bộ JavaScript vào HTML.
3.  Không viết toàn bộ website trong một file JS lớn.
4.  Không hard-code nội dung có thể thay đổi trong file section.
5.  Không trộn data với logic render.
6.  Đặt tên file, biến và hàm rõ ràng, nhất quán.
7.  Mỗi module có trách nhiệm rõ ràng.
8.  Kiểm tra phần tử DOM tồn tại trước khi thao tác.
9.  Không thêm dependency nếu CSS/JS thuần đã đáp ứng tốt.
10. Tránh thao tác DOM lặp lại không cần thiết.
11. Dùng semantic HTML và accessibility attributes.
12. Không dùng `innerHTML` với dữ liệu không tin cậy chưa được kiểm
    soát.
13. Không tạo nút không có hành động.
14. Không tự bịa thông tin cá nhân/thành tích.
15. Không để lỗi console, lỗi import hoặc lỗi asset.
16. Tối ưu ảnh; lazy-load ảnh ngoài vùng nhìn đầu tiên.
17. Chạy `npm run build` sau các thay đổi lớn.
18. Giữ giao diện nhất quán với Design System.
19. Không tự ý đổi palette, font hoặc cấu trúc section đã chốt.
20. Nếu cần thay đổi lớn, giải thích lý do và đề xuất trước.

### 8.4. Design tokens Tailwind v4

Trong `src/style.css`:

``` css
@import "tailwindcss";

@theme {
  --color-blush: #F6E5EA;
  --color-dusty-rose: #E8B7C4;
  --color-rose: #D58FA1;
  --color-ivory: #FFF9F5;
  --color-terracotta: #BD765F;
  --color-burgundy: #874B45;
  --color-text: #514744;
  --color-muted: #8B7B76;
  --color-border: #E9DDD6;

  --font-display: "Playfair Display", serif;
  --font-body: "Be Vietnam Pro", sans-serif;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  margin: 0;
  background: var(--color-ivory);
  color: var(--color-text);
  font-family: var(--font-body);
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3 {
  font-family: var(--font-display);
  color: var(--color-burgundy);
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

Font có thể được nạp bằng `<link>` trong `index.html`. Tránh tải trùng
font. Tailwind v4 dùng `@theme` cho design tokens; không tạo
`tailwind.config.js` chỉ để khai báo các màu ở trên.

------------------------------------------------------------------------

## 9. Lộ trình triển khai

### Sprint 1 -- Foundation

-   Kiểm tra cấu trúc Vite hiện tại.
-   Cấu hình Tailwind CSS v4.
-   Thiết lập font, màu, spacing và base styles.
-   Tạo container/layout utilities.
-   Tạo navbar và footer cơ bản.

### Sprint 2 -- Hero & About

-   Xây dựng Hero hai cột.
-   Thiết lập ảnh chân dung và trang trí.
-   Xây dựng About Me.
-   Hoàn thiện responsive.
-   Kiểm tra typography và spacing.

### Sprint 3 -- Main content

-   Skills.
-   Journey.
-   Academic Projects.
-   Goals.
-   Reflection & Contact.

Mọi section phải lấy nội dung từ data modules.

### Sprint 4 -- Interaction

-   Smooth scroll.
-   Active navigation.
-   Mobile menu.
-   Navbar scroll state.
-   Scroll reveal.
-   Back-to-top.
-   Hover/focus states.

### Sprint 5 -- Polish & deployment

-   Thay dữ liệu mẫu bằng nội dung thật.
-   Thêm ảnh và minh chứng bài tập.
-   Kiểm tra desktop/tablet/mobile.
-   Kiểm tra accessibility và reduced motion.
-   Kiểm tra link, email, asset path.
-   Chạy production build và deploy.

------------------------------------------------------------------------

## 10. Checklist nghiệm thu

### Nội dung

-   [ ] Có giới thiệu bản thân.
-   [ ] Có mục tiêu học tập và định hướng.
-   [ ] Có nhóm kỹ năng.
-   [ ] Có hành trình học tập.
-   [ ] Có khu vực sáu bài tập.
-   [ ] Có phần tổng kết và cảm nhận.
-   [ ] Có link đến bài tập đã hoàn thành.
-   [ ] Nội dung mẫu được đánh dấu và dễ thay thế.

### Data architecture

-   [ ] Nội dung nằm trong `src/js/data/`.
-   [ ] Section import data thay vì hard-code.
-   [ ] Data có cấu trúc object/array rõ ràng.
-   [ ] Xử lý được trường rỗng hoặc thiếu.
-   [ ] Không hiển thị link rỗng.
-   [ ] Không có dữ liệu cá nhân giả được trình bày như sự thật.

### Design

-   [ ] Dùng đúng palette.
-   [ ] Dùng Playfair Display cho heading.
-   [ ] Dùng Be Vietnam Pro cho body.
-   [ ] Hero có ảnh chân dung lớn bên phải trên desktop.
-   [ ] Spacing thống nhất.
-   [ ] Trang trí không lấn át nội dung.
-   [ ] CTA/card có hover và focus states.

### Functionality

-   [ ] Navbar hoạt động.
-   [ ] Mobile menu hoạt động.
-   [ ] Anchor scroll đúng vị trí.
-   [ ] Active section được cập nhật.
-   [ ] Scroll reveal hoạt động.
-   [ ] Back-to-top hoạt động.
-   [ ] Không có nút giả.
-   [ ] Không có lỗi JavaScript trong console.

### Responsive & quality

-   [ ] Không tràn ngang trên mobile.
-   [ ] Layout phù hợp tablet.
-   [ ] Ảnh có crop phù hợp.
-   [ ] Nội dung đọc tốt trên màn hình nhỏ.
-   [ ] Có reduced-motion support.
-   [ ] Có semantic HTML và alt text.
-   [ ] Production build thành công.

------------------------------------------------------------------------

## 11. Hướng dẫn dành cho AI Vibe Coding

Tài liệu này là nguồn yêu cầu chính của dự án.

### Trước khi code

1.  Đọc cấu trúc thư mục và file hiện có.
2.  Kiểm tra phiên bản Vite và Tailwind đang cài.
3.  Không ghi đè hoặc xóa file khi chưa hiểu vai trò.
4.  Đối chiếu yêu cầu với tài liệu này.
5.  Chia công việc thành các bước nhỏ; ưu tiên nền tảng trước.

### Trong khi code

-   Triển khai từng section, không tạo tất cả trong một lần nếu làm giảm
    chất lượng.
-   Giữ đúng Design System.
-   Nội dung phải lấy từ data modules.
-   Dùng placeholder rõ ràng khi thiếu thông tin thật.
-   Không tự bịa hồ sơ cá nhân.
-   Không thêm framework frontend.
-   Không tạo backend/database.
-   Không thêm thư viện cho hiệu ứng CSS đơn giản.
-   Đảm bảo mọi chức năng được quảng cáo đều hoạt động.
-   Giữ code dễ đọc, dễ sửa và dễ mở rộng.

### Sau mỗi phần

1.  Kiểm tra trên trình duyệt.
2.  Kiểm tra console.
3.  Kiểm tra responsive.
4.  Kiểm tra nội dung có lấy từ data file hay chưa.
5.  Chạy build khi phù hợp.
6.  Báo cáo file đã tạo/sửa và cách kiểm tra.

### Thứ tự ưu tiên khi có xung đột

1.  Tính đúng đắn và yêu cầu học phần.
2.  Nội dung thật do chủ sở hữu cung cấp.
3.  Khả năng đọc, accessibility và responsive.
4.  Design System đã chốt.
5.  Hiệu ứng và trang trí.

Không hy sinh khả năng đọc hoặc tính đúng đắn chỉ để giao diện bắt mắt
hơn.

------------------------------------------------------------------------

## 12. Tóm tắt quyết định đã chốt

-   **Tên concept:** Soft Pink Legal Journal.
-   **Phong cách:** Elegant Feminine Editorial -- thanh lịch, nhẹ nhàng.
-   **Màu sắc:** Blush Pink, Warm Ivory, Dusty Rose, Terracotta,
    Burgundy.
-   **Font:** Playfair Display + Be Vietnam Pro.
-   **Hero:** Nội dung bên trái, ảnh chân dung lớn bên phải trên
    desktop.
-   **Bố cục:** Single-page scrolling với About, Skills, Journey,
    Projects, Goals, Reflection & Contact.
-   **Công nghệ:** HTML5, Tailwind CSS v4, Vanilla JavaScript ES
    Modules, Vite.
-   **Dữ liệu:** Tách khỏi giao diện bằng các file JavaScript
    object/array gần JSON.
-   **Animation:** Smooth scroll, scroll reveal, hover tinh tế, navbar
    tương tác.
-   **Responsive:** Desktop, tablet và mobile.
-   **Backend/database:** Không có.

**Nguyên tắc quan trọng nhất:** Website phải đẹp, dễ đọc, dễ cập nhật và
dễ bảo trì. Khi chủ sở hữu muốn đổi thông tin cá nhân, kỹ năng, mục tiêu
hoặc bài tập, họ chỉ cần chỉnh sửa các file trong `src/js/data/`, không
phải tìm nội dung rải rác trong code giao diện.
