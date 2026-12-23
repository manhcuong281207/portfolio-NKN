import { clearElement, el } from "../utils/dom.js";
import { getScrollTop } from "../utils/scroll.js";

/**
 * Thanh tiến trình cuộn trang tinh tế ở mép trên cùng (tối ưu bằng transform scaleX).
 */
export function renderScrollProgress() {
  const slot = document.querySelector("#scroll-progress-slot");
  if (!slot) return;

  clearElement(slot);

  const bar = el("div", {
    className:
      "h-full w-full origin-left scale-x-0 bg-gradient-to-r from-dusty-rose via-rose to-terracotta motion-safe:transition-transform motion-safe:duration-75 ease-out",
  });

  const track = el(
    "div",
    {
      className:
        "fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent pointer-events-none",
      attrs: { "aria-hidden": "true" },
    },
    bar,
  );

  slot.appendChild(track);

  let ticking = false;
  const updateProgress = () => {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, getScrollTop() / maxScroll)) : 0;
    bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateProgress);
    }
  };

  updateProgress();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
}
