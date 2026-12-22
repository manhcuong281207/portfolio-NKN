/**
 * Theo dõi các phần tử có [data-reveal] và kích hoạt hiển thị khi vào viewport.
 * Luôn đảm bảo nội dung không bị ẩn vĩnh viễn nếu trình duyệt không hỗ trợ Observer.
 */
export function observeReveals(root = document) {
  const targets = Array.from(root.querySelectorAll("[data-reveal]"));
  if (targets.length === 0) return () => {};

  if (!("IntersectionObserver" in window)) {
    targets.forEach((node) => node.classList.add("is-visible"));
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      }
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  targets.forEach((node) => observer.observe(node));
  return () => observer.disconnect();
}

/**
 * Cập nhật trạng thái active (is-active & aria-current) cho thanh điều hướng
 * khi người dùng cuộn qua từng section.
 */
export function observeActiveSection({ links, sections }) {
  const navLinks = Array.from(links || []);
  const sectionNodes = Array.from(sections || []);
  if (navLinks.length === 0 || sectionNodes.length === 0) return () => {};

  const setActive = (activeId) => {
    for (const link of navLinks) {
      const isMatch = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  };

  if (!("IntersectionObserver" in window)) {
    return () => {};
  }

  const firstId = sectionNodes[0]?.id;
  if (firstId) setActive(firstId);

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      }
    },
    {
      rootMargin: "-45% 0px -45% 0px",
      threshold: 0,
    },
  );

  sectionNodes.forEach((section) => observer.observe(section));
  return () => observer.disconnect();
}
