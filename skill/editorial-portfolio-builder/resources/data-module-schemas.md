# Schema Mẫu Các Module Dữ liệu (`src/js/data/`)

Mỗi phần nội dung trên trang có một file dữ liệu riêng. Khi tạo portfolio mới, giữ nguyên cấu trúc tách `sectionConfig` (tiêu đề, mô tả, nhãn nút, ảnh) và mảng/object nội dung.

## 1. `site.js` & `navigation.js`

```js
// site.js
export const siteConfig = {
  siteName: "Tên Portfolio",
  wordmark: "Tên ngắn",
  navSubtitle: "Phụ đề cạnh logo",
  tagline: "Câu slogan ngắn",
  language: "vi",
  copyrightYear: 2026,
  author: "Họ tên đầy đủ",
  footerNote: "Lời cảm ơn ở chân trang.",
  navbar: {
    primaryNavAriaLabel: "Điều hướng chính",
    mobileNavAriaLabel: "Điều hướng di động",
    openMenuAriaLabel: "Mở menu điều hướng",
    closeMenuAriaLabel: "Đóng menu điều hướng",
  },
  footer: {
    backToTopLabel: "Về đầu trang",
    backToTopAriaLabel: "Quay về đầu trang",
  },
  intro: {
    enabled: true,
    eyebrow: "Tên · Subtitle",
    title: "Welcome to my portfolio",
    holdMs: 1200,
  },
};

// navigation.js
export const navigationItems = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "journey", label: "Journey", href: "#journey" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "goals", label: "Goals", href: "#goals" },
  { id: "reflection", label: "Reflection", href: "#reflection" },
  { id: "contact", label: "Contact", href: "#contact" },
];
```

## 2. `personal.js` (Profile: Hero & About)

```js
import photo1 from "../../assets/me/photo1.jpg";
import schoolLogo from "../../assets/school/logo.svg";

export const profileImages = {
  avatar: photo1,
  avatarAlt: "Mô tả ảnh chân dung",
  heroGallery: [
    { id: "photo-1", src: photo1, alt: "Mô tả ảnh 1" },
  ],
  secondaryImage: "",
  secondaryImageAlt: "",
  secondaryImageCaption: "",
  schoolLogo,
};

export const personalInfo = {
  fullName: "Họ Và Tên",
  displayName: "Tên ngắn",
  title: "Danh xưng / Chuyên ngành",
  major: "Ngành học",
  university: "Tên trường / Đơn vị",
  schoolShortName: "Viết tắt",
  className: "",
  studentId: "",
  location: "Thành phố, Việt Nam",
  quote: "Câu trích dẫn yêu thích.",
};

export const heroSection = {
  greeting: "HELLO, NICE TO MEET YOU!",
  classLabelPrefix: "Lớp",
  studentIdLabelPrefix: "MSSV",
  description: "Đoạn giới thiệu ngắn ở Hero.",
  primaryCtaLabel: "Khám phá hành trình",
  primaryCtaHref: "#journey",
  secondaryCtaLabel: "Về mình",
  secondaryCtaHref: "#about",
  scrollPromptLabel: "Cuộn xuống để khám phá",
  scrollPromptHref: "#about",
  galleryAriaLabel: "Bộ sưu tập ảnh chân dung",
  avatarFallbackText: "Ảnh chân dung sẽ được cập nhật tại đây.",
};

export const aboutSection = {
  eyebrow: "About",
  title: "Đôi nét về bản thân",
  subtitle: "",
  classLabelPrefix: "Lớp",
  studentIdLabelPrefix: "MSSV",
  paragraphs: ["Đoạn 1...", "Đoạn 2..."],
  interestsTitle: "A few things I love",
  interests: ["Sở thích 1", "Sở thích 2"],
};
```

## 3. `skills.js`, `journey.js`, `projects.js`, `goals.js`, `reflection.js`, `contact.js`

- **`skills.js`:** `skillsSection` (`eyebrow`, `title`, `subtitle`, `badgeSuffix`, `noteTitle`, `noteDescription`, `image`, `imageAlt`) + `skillGroups` (`[{ id, title, description, icon, skills }]`).
- **`journey.js`:** `journeySection` (`eyebrow`, `title`, `subtitle`, `cardBadge`, `cardDescription`, `image`, `imageAlt`) + `journeyItems` (`[{ id, period, title, description, image, imageAlt, highlights }]`).
- **`projects.js`:** `projectsSection` (`eyebrow`, `title`, `subtitle`, `progressBadge`, `progressSuffix`, `progressDescription`, `statusLabels`, `mediaPlaceholderPrefix`, `detailButtonLabel`, `pendingDetailNote`, `mobileControls`) + `projects` (`[{ id, number, title, category, description, image, imageAlt, status, detailUrl, evidence }]`). Không ghi cứng tổng số bài vào chữ tiêu đề/mô tả để dễ thêm bài sau này.
- **`goals.js`:** `goalsSection` (`eyebrow`, `title`, `subtitle`, `cardBadge`, `cardDescription`, `itemPrefix`, `image`, `imageAlt`) + `goals` (`[{ id, title, description, icon }]`).
- **`reflection.js`:** `reflectionSection` (`eyebrow`, `learningsTitle`, `challengesTitle`, `conclusionBadge`, `conclusionFooter`, `image`, `imageAlt`) + `reflection` (`{ title, introduction, learnings, challenges, conclusion }`).
- **`contact.js`:** `contactSection` (`eyebrow`, `title`, `subtitle`, `labels`, `emailButtonLabel`, `emptyHint`, `image`, `imageAlt`) + `contactInfo` (`{ email, phone, address, socialLinks }`).
