import { siteConfig } from "../data/site.js";
import { prefersReducedMotion } from "../utils/scroll.js";

/**
 * Điều khiển màn hình chào mừng "Welcome to my portfolio" (~0.7s):
 * Xuất hiện -> trượt lên & mờ dần -> hiển thị trang chính.
 */
export function initIntro() {
  const splash = document.querySelector("#intro-splash");
  if (!splash) return;

  const introConfig = siteConfig.intro || {};
  if (
    introConfig.enabled === false ||
    Boolean(window.location.hash) ||
    prefersReducedMotion()
  ) {
    splash.remove();
    return;
  }

  const eyebrowEl = splash.querySelector("#intro-eyebrow");
  const titleEl = splash.querySelector("#intro-title");

  if (eyebrowEl && introConfig.eyebrow) {
    eyebrowEl.textContent = introConfig.eyebrow;
  }
  if (titleEl && introConfig.title) {
    titleEl.textContent = introConfig.title;
  }

  let dismissed = false;
  let holdTimer = null;
  let cleanupTimer = null;

  const finishIntro = () => {
    window.clearTimeout(cleanupTimer);
    splash.remove();
  };

  const dismissIntro = () => {
    if (dismissed) return;
    dismissed = true;
    window.clearTimeout(holdTimer);
    splash.classList.add("is-leaving");

    splash.addEventListener(
      "transitionend",
      (event) => {
        if (event.target === splash && event.propertyName === "opacity") {
          finishIntro();
        }
      },
      { once: true },
    );

    cleanupTimer = window.setTimeout(finishIntro, 360);
  };

  const holdMs = Number.isFinite(introConfig.holdMs) ? introConfig.holdMs : 420;
  holdTimer = window.setTimeout(dismissIntro, holdMs);
}
