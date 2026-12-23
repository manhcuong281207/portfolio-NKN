/**
 * Theo dõi từng section:
 * - Khi kéo được khoảng 2/5 màn hình (40% từ đáy lên), kích hoạt toàn bộ item thuộc section đó cùng lúc.
 * - Khi cuộn ngược lên và section rời vùng 2/5 màn hình, gỡ .is-visible để tua ngược hiệu ứng.
 * - Giữ phần Hero (#home) hiển thị ngay khi ở đầu trang.
 */
export function observeReveals(root = document) {
  const sections = Array.from(root.querySelectorAll("main > section[id]"));
  if (sections.length === 0) return () => {};

  if (!("IntersectionObserver" in window)) {
    sections.forEach((section) => section.classList.add("is-visible"));
    return () => {};
  }

  const shouldKeepHeroVisible = (section) =>
    window.scrollY < 24 && section.id === "home";

  sections.forEach((section) => {
    if (shouldKeepHeroVisible(section)) {
      section.classList.add("is-visible");
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || shouldKeepHeroVisible(entry.target)) {
          entry.target.classList.add("is-visible");
        } else {
          entry.target.classList.remove("is-visible");
        }
      }
    },
    {
      threshold: 0,
      rootMargin: "0px 0px -40% 0px",
    },
  );

  sections.forEach((section) => observer.observe(section));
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
  const lastId = sectionNodes[sectionNodes.length - 1]?.id;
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
      rootMargin: "-25% 0px -55% 0px",
      threshold: 0,
    },
  );

  sectionNodes.forEach((section) => observer.observe(section));

  const syncBoundarySections = () => {
    if (window.scrollY < 40 && firstId) {
      setActive(firstId);
      return;
    }

    const nearBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 16;
    if (nearBottom && lastId) {
      setActive(lastId);
    }
  };

  window.addEventListener("scroll", syncBoundarySections, { passive: true });

  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", syncBoundarySections);
  };
}
