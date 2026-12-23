import { siteConfig } from "./data/site.js";
import { renderNavbar } from "./components/navbar.js";
import { renderFooter } from "./components/footer.js";
import { renderHero } from "./sections/hero.js";
import { renderAbout } from "./sections/about.js";
import { clearElement, createIcon, createSectionHeading, el } from "./utils/dom.js";
import { observeActiveSection, observeReveals } from "./utils/observer.js";

/**
 * Tạo khung minh họa cho các section chờ triển khai ở Giai đoạn 3.
 */
function createUpcomingMediaCard({ badgeText, captionText, icon = "sparkles" }) {
  return el(
    "div",
    {
      className: "editorial-media-frame aspect-[4/3] flex flex-col justify-between p-7 md:p-9",
      dataset: { reveal: "" },
    },
    el(
      "div",
      { className: "flex items-center justify-between gap-3" },
      el("span", {
        className: "journal-badge",
        text: badgeText,
      }),
      el(
        "span",
        {
          className:
            "inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/80 border border-border text-terracotta",
          attrs: { "aria-hidden": "true" },
        },
        createIcon(icon, "w-5 h-5"),
      ),
    ),
    el(
      "div",
      { className: "my-auto py-6 text-center space-y-2" },
      el("p", {
        className: "font-display italic text-xl md:text-2xl text-burgundy",
        text: siteConfig.tagline,
      }),
      el("p", {
        className: "text-sm text-muted max-w-xs mx-auto",
        text: captionText,
      }),
    ),
    el("div", {
      className: "h-1 w-16 mx-auto rounded-full bg-dusty-rose/80",
      attrs: { "aria-hidden": "true" },
    }),
  );
}

/**
 * Hiển thị khung giữ chỗ bố cục so le cho các section của Giai đoạn 3.
 */
function renderUpcomingSections() {
  const alternatingSections = [
    {
      id: "skills",
      headingId: "skills-heading",
      eyebrow: "My Skills",
      title: "Kỹ năng học tập & số",
      subtitle: "Cột nội dung kỹ năng bên trái — khung minh họa bên phải.",
      reversed: false,
      badge: "02 · Core Skills",
      caption: "Minh họa nhóm kỹ năng học thuật, tư duy, hợp tác và số (Giai đoạn 3).",
      icon: "book-open",
    },
    {
      id: "journey",
      headingId: "journey-heading",
      eyebrow: "My Journey",
      title: "Hành trình phát triển",
      subtitle: "Khung tổng quan hành trình bên trái — timeline các mốc bên phải.",
      reversed: true,
      badge: "03 · Learning Timeline",
      caption: "Điểm nhấn hành trình học tập đại học (Giai đoạn 3).",
      icon: "sprout",
    },
    {
      id: "projects",
      headingId: "projects-heading",
      eyebrow: "Academic Projects",
      title: "Sáu bài tập học phần",
      subtitle: "Giới thiệu học phần bên trái — khung nổi bật bên phải, kèm lưới 6 bài tập (Giai đoạn 3).",
      reversed: false,
      badge: "04 · 6 Assignments",
      caption: "Nơi tổng hợp 6 bài tập thành phần của học phần.",
      icon: "file-text",
    },
    {
      id: "goals",
      headingId: "goals-heading",
      eyebrow: "My Goals",
      title: "Mục tiêu học tập",
      subtitle: "Khung định hướng bên trái — 3 nhóm mục tiêu bên phải.",
      reversed: true,
      badge: "05 · Future Direction",
      caption: "Academic Growth, Personal Development & Digital Competence.",
      icon: "graduation-cap",
    },
    {
      id: "reflection",
      headingId: "reflection-heading",
      eyebrow: "Reflection",
      title: "Tổng kết & Cảm nhận",
      subtitle: "Nội dung đúc kết bài học bên trái — khung trích dẫn/cảm nhận bên phải.",
      reversed: false,
      badge: "06 · What I Learned",
      caption: "Những bài học và trải nghiệm rút ra từ học phần.",
      icon: "sparkles",
    },
    {
      id: "contact",
      headingId: "contact-heading",
      eyebrow: "Contact",
      title: "Kết nối & Liên hệ",
      subtitle: "Khung lời mời kết nối bên trái — thông tin liên hệ bên phải.",
      reversed: true,
      badge: "07 · Stay in Touch",
      caption: "Email và các kênh mạng xã hội chính thức.",
      icon: "mail",
    },
  ];

  for (const item of alternatingSections) {
    const section = document.querySelector(`#${item.id}`);
    if (!section) continue;
    clearElement(section);

    const heading = createSectionHeading({
      eyebrow: item.eyebrow,
      title: item.title,
      subtitle: item.subtitle,
      headingId: item.headingId,
    });
    heading.classList.remove("mb-10", "md:mb-12");

    const contentColumn = el(
      "div",
      { className: "editorial-split__content space-y-4" },
      heading,
    );

    const mediaColumn = el(
      "div",
      { className: "editorial-split__media" },
      createUpcomingMediaCard({
        badgeText: item.badge,
        captionText: item.caption,
        icon: item.icon,
      }),
    );

    section.appendChild(
      el(
        "div",
        { className: "journal-container" },
        el(
          "div",
          {
            className: item.reversed
              ? "editorial-split editorial-split--reversed"
              : "editorial-split",
          },
          contentColumn,
          mediaColumn,
        ),
      ),
    );
  }
}

function initApp() {
  document.documentElement.classList.add("js-motion");

  const navLinks = renderNavbar();
  renderHero();
  renderAbout();
  renderUpcomingSections();
  renderFooter();

  const sections = document.querySelectorAll("main > section[id]");
  observeReveals(document);
  observeActiveSection({ links: navLinks, sections });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
