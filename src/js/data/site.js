/**
 * Cấu hình chung của website Portfolio (Thương hiệu, Navbar, Footer).
 * Favicon hiện được cấu hình tại public/Hello_Kitty_logo_PNG_(1).png và index.html.
 */
export const siteConfig = {
  siteName: "Soft Pink Legal Journal",
  wordmark: "Khánh Ninh",
  navSubtitle: "Legal Journal",
  tagline: "A gentle mind, a growing journey.",
  language: "vi",
  copyrightYear: 2026,
  author: "Nguyễn Khánh Ninh",
  footerNote: "Cảm ơn bạn đã ghé qua trang nhật ký học tập nhỏ của mình.",
  navbar: {
    primaryNavAriaLabel: "Điều hướng chính",
    mobileNavAriaLabel: "Điều hướng di động",
    openMenuAriaLabel: "Mở menu điều hướng",
    closeMenuAriaLabel: "Đóng menu điều hướng",
  },
  footer: {
    backToTopLabel: "Về đầu trang",
    backToTopAriaLabel: "Quay về đầu trang",
    floatingBackToTopTitle: "Lên đầu trang",
  },
  intro: {
    enabled: true,
    eyebrow: "Nguyễn Khánh Ninh · Legal Journal",
    title: "Welcome to my portfolio",
    holdMs: 1500,
  },
};
