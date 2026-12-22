import "../style.css";
import { siteConfig } from "./data/site.js";
import { personalInfo } from "./data/personal.js";
import { renderNavbar } from "./components/navbar.js";
import { renderFooter } from "./components/footer.js";
import { clearElement, createIcon, createSectionHeading, el, isSafeUrl } from "./utils/dom.js";
import { observeActiveSection, observeReveals } from "./utils/observer.js";

/**
 * Tạo khung ảnh hoặc khung minh họa cho cột media trong bố cục so le.
 */
function createEditorialMediaCard({ imageSrc, imageAlt, aspectClass = "aspect-[4/3]", badgeText, captionText, icon = "sparkles" }) {
  if (isSafeUrl(imageSrc)) {
    return el(
      "div",
      {
        className: `editorial-media-frame ${aspectClass}`,
        dataset: { reveal: "" },
      },
      el("img", {
        attrs: {
          src: imageSrc,
          alt: imageAlt || "",
          loading: "lazy",
        },
      }),
    );
  }

  return el(
    "div",
    {
      className: `editorial-media-frame ${aspectClass} flex flex-col justify-between p-7 md:p-9`,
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
 * Hiển thị khung nền bố cục so le (alternating) cho từng section.
 * Hero: chữ trái - ảnh phải -> About: ảnh trái - chữ phải -> tiếp tục đảo chiều luân phiên.
 */
function renderFoundationShell() {
  const hero = document.querySelector("#home");
  if (hero) {
    clearElement(hero);

    const heroContent = el(
      "div",
      { className: "editorial-split__content space-y-5", dataset: { reveal: "" } },
      el("p", {
        className: "section-eyebrow",
        text: personalInfo.heroGreeting,
      }),
      el("h1", {
        className:
          "font-display text-4xl sm:text-5xl lg:text-[62px] font-semibold text-burgundy leading-[1.15]",
        text: personalInfo.fullName,
        attrs: { id: "hero-heading" },
      }),
      el("p", {
        className: "font-display italic text-xl md:text-2xl text-terracotta",
        text: `${personalInfo.title} · ${siteConfig.siteName}`,
      }),
      el("p", {
        className: "max-w-xl text-base text-text leading-relaxed",
        text: personalInfo.heroDescription,
      }),
      el(
        "div",
        { className: "pt-2 flex flex-wrap gap-3" },
        el("a", {
          className: "btn-primary",
          text: "Explore My Journey",
          attrs: { href: "#journey" },
        }),
        el("a", {
          className: "btn-secondary",
          text: "About Me",
          attrs: { href: "#about" },
        }),
      ),
    );

    const heroMedia = el(
      "div",
      { className: "editorial-split__media" },
      createEditorialMediaCard({
        imageSrc: personalInfo.avatar,
        imageAlt: personalInfo.avatarAlt,
        aspectClass: "aspect-[4/5] max-w-md mx-auto lg:ml-auto",
        badgeText: "Portrait",
        captionText: "Ảnh chân dung sẽ hiển thị tại đây.",
        icon: "heart",
      }),
    );

    hero.appendChild(
      el(
        "div",
        { className: "journal-container" },
        el(
          "div",
          { className: "editorial-split editorial-split--hero" },
          heroContent,
          heroMedia,
        ),
      ),
    );
  }

  const alternatingSections = [
    {
      id: "about",
      headingId: "about-heading",
      eyebrow: "About Me",
      title: "Giới thiệu bản thân",
      subtitle: "Cột ảnh/minh họa bên trái — nội dung giới thiệu bên phải (đảo chiều so với Hero).",
      reversed: true,
      badge: "01 · Personal Story",
      caption: "Khung ảnh phụ hoặc trích dẫn cá nhân (Giai đoạn 2).",
      icon: "heart",
    },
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
      createEditorialMediaCard({
        aspectClass: "aspect-[4/3]",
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
  renderFoundationShell();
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
