import { siteConfig } from "../data/site.js";
import { clearElement, createIcon, el } from "../utils/dom.js";
import { isScrolledPast, scrollToTop } from "../utils/scroll.js";

/**
 * Nút quay về đầu trang (floating Back-to-Top) hiển thị khi cuộn xuống sâu.
 */
export function renderBackToTop() {
  const slot = document.querySelector("#back-to-top-slot");
  if (!slot) return;

  clearElement(slot);

  const footerLabels = siteConfig.footer || {};

  const button = el(
    "button",
    {
      className:
        "fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center justify-center min-w-11 min-h-11 rounded-full bg-burgundy text-white border border-burgundy shadow-[0_12px_28px_-10px_rgba(135,75,69,0.6)] hover:bg-[#723d38] transition-all duration-200 cursor-pointer opacity-0 translate-y-2 pointer-events-none",
      attrs: {
        type: "button",
        "aria-label": footerLabels.backToTopAriaLabel || "Back to top",
        "aria-hidden": "true",
        tabindex: "-1",
      },
      on: {
        click: () => scrollToTop(),
      },
    },
    createIcon("arrow-up", "w-5 h-5"),
  );

  slot.appendChild(button);

  let ticking = false;
  const syncVisibility = () => {
    const visible = isScrolledPast(420);
    button.classList.toggle("opacity-100", visible);
    button.classList.toggle("translate-y-0", visible);
    button.classList.toggle("pointer-events-auto", visible);
    button.classList.toggle("opacity-0", !visible);
    button.classList.toggle("translate-y-2", !visible);
    button.classList.toggle("pointer-events-none", !visible);

    if (visible) {
      button.removeAttribute("aria-hidden");
      button.removeAttribute("tabindex");
    } else {
      button.setAttribute("aria-hidden", "true");
      button.setAttribute("tabindex", "-1");
    }
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(syncVisibility);
    }
  };

  syncVisibility();
  window.addEventListener("scroll", onScroll, { passive: true });
}
