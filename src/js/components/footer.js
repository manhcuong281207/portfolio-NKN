import { siteConfig } from "../data/site.js";
import { personalInfo } from "../data/personal.js";
import { clearElement, createIcon, el } from "../utils/dom.js";
import { scrollToTop } from "../utils/scroll.js";

/**
 * Khởi tạo phần chân trang (Footer) với wordmark, bản quyền và liên kết về đầu trang.
 */
export function renderFooter() {
  const footer = document.querySelector("#site-footer");
  if (!footer) return;

  clearElement(footer);
  footer.className = "border-t border-border bg-ivory";

  const footerLabels = siteConfig.footer || {};

  const backToTopBtn = el(
    "button",
    {
      className: "btn-secondary text-sm",
      attrs: {
        type: "button",
        "aria-label": footerLabels.backToTopAriaLabel || "Back to top",
      },
      on: {
        click: () => scrollToTop(),
      },
    },
    el("span", { text: footerLabels.backToTopLabel || "Back to top" }),
    createIcon("arrow-up", "w-4 h-4"),
  );

  const brandColumn = el(
    "div",
    { className: "space-y-2" },
    el("p", {
      className: "font-display text-xl font-semibold text-burgundy",
      text: personalInfo.fullName || siteConfig.author,
    }),
    el("p", {
      className: "text-sm italic text-terracotta",
      text: siteConfig.tagline,
    }),
    siteConfig.footerNote
      ? el("p", {
          className: "text-sm text-muted max-w-md",
          text: siteConfig.footerNote,
        })
      : null,
  );

  const metaRow = el(
    "div",
    {
      className:
        "mt-8 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-muted",
    },
    el("p", {
      text: `© ${siteConfig.copyrightYear} ${siteConfig.author} · ${siteConfig.siteName}`,
    }),
    el("p", {
      text: personalInfo.major,
    }),
  );

  const inner = el(
    "div",
    { className: "journal-container py-10 md:py-12" },
    el(
      "div",
      {
        className:
          "flex flex-col md:flex-row md:items-center md:justify-between gap-6",
      },
      brandColumn,
      backToTopBtn,
    ),
    metaRow,
  );

  footer.appendChild(inner);
}
