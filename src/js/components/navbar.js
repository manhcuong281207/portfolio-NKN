import { siteConfig } from "../data/site.js";
import { navigationItems } from "../data/navigation.js";
import { clearElement, createIcon, el } from "../utils/dom.js";
import { isScrolledPast } from "../utils/scroll.js";

/**
 * Khởi tạo thanh điều hướng cố định (Navbar) cho desktop và mobile.
 */
export function renderNavbar() {
  const header = document.querySelector("#site-header");
  if (!header) return [];

  clearElement(header);
  header.className =
    "sticky top-0 z-40 border-b border-transparent bg-ivory/80 backdrop-blur-sm transition-all duration-200";

  const mobilePanelId = "mobile-nav-panel";
  let isMenuOpen = false;
  const navLabels = siteConfig.navbar || {};

  const brandLink = el(
    "a",
    {
      className:
        "inline-flex items-center gap-2.5 py-1 text-lg md:text-xl font-semibold tracking-tight text-burgundy no-underline",
      attrs: { href: "#home" },
    },
    el("span", {
      className: "font-display",
      text: siteConfig.wordmark || siteConfig.siteName,
    }),
    siteConfig.navSubtitle
      ? el("span", {
          className:
            "hidden sm:inline-block text-[11px] font-medium uppercase tracking-[0.16em] text-terracotta",
          text: siteConfig.navSubtitle,
        })
      : null,
  );

  const desktopLinks = navigationItems.map((item) =>
    el("a", {
      className:
        "site-nav-link relative inline-flex items-center min-h-11 px-1 text-sm font-medium text-text hover:text-burgundy transition-colors no-underline after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-2 after:h-0.5 after:bg-burgundy after:scale-x-0 after:origin-left after:transition-transform after:duration-200",
      text: item.label,
      attrs: { href: item.href },
    }),
  );

  const desktopNav = el(
    "nav",
    {
      className: "hidden lg:block",
      attrs: { "aria-label": navLabels.primaryNavAriaLabel || "Main navigation" },
    },
    el(
      "ul",
      { className: "site-nav-links flex items-center gap-6 list-none m-0 p-0" },
      desktopLinks.map((link) => el("li", {}, link)),
    ),
  );

  const toggleIconSlot = el("span", {
    className: "inline-flex items-center justify-center",
    attrs: { "aria-hidden": "true" },
  });
  toggleIconSlot.appendChild(createIcon("menu", "w-5 h-5"));

  const mobileToggle = el(
    "button",
    {
      className:
        "lg:hidden inline-flex items-center justify-center min-w-11 min-h-11 rounded-full border border-border bg-white text-burgundy hover:bg-blush transition-colors cursor-pointer",
      attrs: {
        type: "button",
        "aria-expanded": "false",
        "aria-controls": mobilePanelId,
        "aria-label": navLabels.openMenuAriaLabel || "Open menu",
      },
    },
    toggleIconSlot,
  );

  const mobileLinks = navigationItems.map((item) =>
    el("a", {
      className:
        "site-nav-link flex items-center justify-between min-h-11 px-4 py-2.5 rounded-xl text-sm font-medium text-text hover:bg-blush hover:text-burgundy transition-colors no-underline",
      text: item.label,
      attrs: { href: item.href },
    }),
  );

  const mobilePanel = el(
    "div",
    {
      className:
        "lg:hidden hidden border-t border-border bg-ivory/95 backdrop-blur-md",
      attrs: { id: mobilePanelId },
    },
    el(
      "nav",
      {
        className: "journal-container py-4",
        attrs: { "aria-label": navLabels.mobileNavAriaLabel || "Mobile navigation" },
      },
      el(
        "ul",
        { className: "flex flex-col gap-1 list-none m-0 p-0" },
        mobileLinks.map((link) => el("li", {}, link)),
      ),
    ),
  );

  const setMenuState = (nextOpen, { restoreFocus = false } = {}) => {
    isMenuOpen = nextOpen;
    mobileToggle.setAttribute("aria-expanded", String(nextOpen));
    mobileToggle.setAttribute(
      "aria-label",
      nextOpen
        ? navLabels.closeMenuAriaLabel || "Close menu"
        : navLabels.openMenuAriaLabel || "Open menu",
    );
    mobilePanel.classList.toggle("hidden", !nextOpen);

    clearElement(toggleIconSlot);
    toggleIconSlot.appendChild(createIcon(nextOpen ? "x" : "menu", "w-5 h-5"));

    if (!nextOpen && restoreFocus) {
      mobileToggle.focus();
    }
  };

  mobileToggle.addEventListener("click", () => {
    setMenuState(!isMenuOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuOpen) {
      setMenuState(false, { restoreFocus: true });
    }
  });

  const bar = el(
    "div",
    {
      className:
        "journal-container flex items-center justify-between gap-4 min-h-[72px]",
    },
    brandLink,
    desktopNav,
    mobileToggle,
  );

  header.append(bar, mobilePanel);

  const syncScrollAppearance = () => {
    const scrolled = isScrolledPast(16);
    header.classList.toggle("bg-ivory/95", scrolled);
    header.classList.toggle("backdrop-blur-md", scrolled);
    header.classList.toggle("border-border", scrolled);
    header.classList.toggle("border-transparent", !scrolled);
    header.classList.toggle("shadow-[0_8px_24px_-20px_rgba(81,71,68,0.4)]", scrolled);
  };

  syncScrollAppearance();
  window.addEventListener("scroll", syncScrollAppearance, { passive: true });

  return [...desktopLinks, ...mobileLinks];
}
