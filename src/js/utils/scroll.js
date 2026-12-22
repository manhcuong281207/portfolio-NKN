/**
 * Kiểm tra tùy chọn giảm chuyển động của hệ điều hành / trình duyệt.
 */
export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Lấy vị trí cuộn dọc hiện tại.
 */
export function getScrollTop() {
  return window.scrollY || document.documentElement.scrollTop || 0;
}

/**
 * Kiểm tra trang đã cuộn qua ngưỡng threshold (px) hay chưa.
 */
export function isScrolledPast(threshold = 24) {
  return getScrollTop() > threshold;
}

/**
 * Cuộn lên đầu trang, tôn trọng prefers-reduced-motion.
 */
export function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}
