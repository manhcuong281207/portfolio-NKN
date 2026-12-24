import { projects, projectsSection } from "./data/projects.js";
import { siteConfig } from "./data/site.js";
import { renderFooter } from "./components/footer.js";
import { renderScrollProgress } from "./components/scroll-progress.js";
import { renderBackToTop } from "./components/back-to-top.js";
import { clearElement, createIcon, el, isSafeUrl } from "./utils/dom.js";
import {
  createStatusPill,
  getHomePageUrl,
  getProjectPageUrl,
  renderDetailBlock,
} from "./utils/project-detail.js";
import { isScrolledPast, scrollToTop } from "./utils/scroll.js";

function resolveProjectIndexFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  if (!requestedId) return 0;

  const foundIndex = projects.findIndex((item) => item.id === requestedId);
  return foundIndex >= 0 ? foundIndex : 0;
}

function isModifiedClick(event) {
  return (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}

function initProjectPage() {
  const header = document.querySelector("#project-header");
  const main = document.querySelector("#project-main");
  if (!header || !main || projects.length === 0) return;

  const readerLabels = projectsSection.reader || {};
  const statusLabels = projectsSection.statusLabels || {};
  const navLabels = siteConfig.navbar || {};
  const totalCount = projects.length;
  let activeIndex = resolveProjectIndexFromUrl();
  let isMenuOpen = false;

  clearElement(header);
  header.className =
    "sticky top-0 z-40 border-b border-transparent bg-ivory/95 transition-colors duration-200";

  const homeUrl = getHomePageUrl("#home");
  const homeProjectsUrl = getHomePageUrl("#projects");
  const mobilePanelId = "project-mobile-nav-panel";

  const brandLink = el(
    "a",
    {
      className:
        "inline-flex items-center gap-2.5 py-1 text-lg md:text-xl font-semibold tracking-tight text-burgundy no-underline shrink-0",
      attrs: { href: homeUrl },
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

  const desktopHomeLink = el(
    "a",
    {
      className:
        "site-nav-link site-nav-link--desktop inline-flex items-center gap-1.5 min-h-10 px-3.5 py-1.5 rounded-full border border-dusty-rose/80 bg-blush/60 text-sm font-medium text-burgundy hover:bg-blush hover:border-terracotta transition-all duration-200 no-underline whitespace-nowrap shrink-0",
      attrs: {
        href: homeUrl,
        "aria-label": readerLabels.homeAriaLabel || "Quay về trang chủ",
      },
    },
    createIcon("home", "w-4 h-4 shrink-0"),
    el("span", { text: readerLabels.homeLabel || "Về trang chủ" }),
  );

  const desktopAssignmentLinks = projects.map((project, idx) =>
    el(
      "a",
      {
        className:
          "site-nav-link site-nav-link--desktop inline-flex items-center min-h-10 px-3 py-1.5 rounded-full border border-transparent text-sm font-medium text-text hover:text-burgundy hover:bg-blush/55 transition-all duration-200 no-underline whitespace-nowrap",
        text: project.category,
        attrs: {
          href: getProjectPageUrl(project.id),
          title: `${project.category}: ${project.title}`,
        },
        on: {
          click: (event) => {
            if (isModifiedClick(event)) return;
            event.preventDefault();
            selectProject(idx, { pushHistory: true, scrollTopOnSwitch: true });
          },
        },
      },
    ),
  );

  const desktopNav = el(
    "nav",
    {
      className: "hidden lg:flex items-center gap-2 min-w-0",
      attrs: {
        "aria-label":
          readerLabels.navAriaLabel || "Thanh chọn bài tập và về trang chủ",
      },
    },
    desktopHomeLink,
    el("span", {
      className: "h-5 w-px bg-border mx-1 shrink-0",
      attrs: { "aria-hidden": "true" },
    }),
    el(
      "ul",
      {
        className:
          "project-nav-scroll flex items-center gap-1 list-none m-0 p-0 overflow-x-auto",
      },
      desktopAssignmentLinks.map((link) => el("li", { className: "shrink-0" }, link)),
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
        "aria-label": navLabels.openMenuAriaLabel || "Mở menu điều hướng",
      },
    },
    toggleIconSlot,
  );

  const mobileAssignmentLinks = projects.map((project, idx) =>
    el(
      "a",
      {
        className:
          "site-nav-link site-nav-link--mobile flex items-center gap-3 min-h-11 px-4 py-2.5 rounded-xl border-l-4 border-transparent text-sm text-text hover:bg-blush/70 hover:text-burgundy transition-colors no-underline",
        attrs: { href: getProjectPageUrl(project.id) },
        on: {
          click: (event) => {
            if (isModifiedClick(event)) return;
            event.preventDefault();
            setMenuState(false);
            selectProject(idx, { pushHistory: true, scrollTopOnSwitch: true });
          },
        },
      },
      el("span", {
        className:
          "px-2.5 py-0.5 rounded-full bg-blush border border-dusty-rose/70 text-xs font-semibold text-burgundy shrink-0",
        text: project.category,
      }),
      el("span", {
        className: "font-medium truncate",
        text: project.title,
      }),
    ),
  );

  const mobilePanel = el(
    "div",
    {
      className:
        "lg:hidden hidden border-t border-border bg-ivory/95 backdrop-blur-md max-h-[75vh] overflow-y-auto",
      attrs: { id: mobilePanelId },
    },
    el(
      "nav",
      {
        className: "journal-container py-4 space-y-3",
        attrs: {
          "aria-label":
            readerLabels.mobileNavAriaLabel || "Menu chọn bài tập trên di động",
        },
      },
      el(
        "div",
        { className: "grid grid-cols-1 sm:grid-cols-2 gap-2" },
        el(
          "a",
          {
            className:
              "flex items-center gap-2 min-h-11 px-4 py-2.5 rounded-xl bg-blush/75 border border-dusty-rose/80 text-sm font-semibold text-burgundy no-underline",
            attrs: { href: homeUrl },
          },
          createIcon("home", "w-4 h-4 shrink-0"),
          el("span", { text: readerLabels.homeLabel || "Về trang chủ" }),
        ),
        el(
          "a",
          {
            className:
              "flex items-center gap-2 min-h-11 px-4 py-2.5 rounded-xl bg-white border border-border text-sm font-medium text-burgundy no-underline",
            attrs: { href: homeProjectsUrl },
          },
          createIcon("file-text", "w-4 h-4 shrink-0"),
          el("span", {
            text: readerLabels.projectsListLabel || "Danh sách bài tập",
          }),
        ),
      ),
      el(
        "p",
        {
          className:
            "pt-2 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta",
          text: readerLabels.chooseAssignmentHeading || "Chọn bài tập học phần",
        },
      ),
      el(
        "ul",
        { className: "flex flex-col gap-1 list-none m-0 p-0" },
        mobileAssignmentLinks.map((link) => el("li", {}, link)),
      ),
    ),
  );

  function setMenuState(nextOpen, { restoreFocus = false } = {}) {
    isMenuOpen = nextOpen;
    mobileToggle.setAttribute("aria-expanded", String(nextOpen));
    mobileToggle.setAttribute(
      "aria-label",
      nextOpen
        ? navLabels.closeMenuAriaLabel || "Đóng menu điều hướng"
        : navLabels.openMenuAriaLabel || "Mở menu điều hướng",
    );
    mobilePanel.classList.toggle("hidden", !nextOpen);

    clearElement(toggleIconSlot);
    toggleIconSlot.appendChild(createIcon(nextOpen ? "x" : "menu", "w-5 h-5"));

    if (!nextOpen && restoreFocus) {
      mobileToggle.focus();
    }
  }

  mobileToggle.addEventListener("click", () => {
    setMenuState(!isMenuOpen);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuOpen) {
      setMenuState(false, { restoreFocus: true });
    }
  });

  header.append(
    el(
      "div",
      {
        className:
          "journal-container flex items-center justify-between gap-4 min-h-[72px]",
      },
      brandLink,
      desktopNav,
      mobileToggle,
    ),
    mobilePanel,
  );

  const syncScrollAppearance = () => {
    const scrolled = isScrolledPast(16);
    header.classList.toggle("md:backdrop-blur-md", scrolled);
    header.classList.toggle("border-border", scrolled);
    header.classList.toggle("border-transparent", !scrolled);
    header.classList.toggle(
      "shadow-[0_8px_24px_-20px_rgba(81,71,68,0.4)]",
      scrolled,
    );
  };

  syncScrollAppearance();
  window.addEventListener("scroll", syncScrollAppearance, { passive: true });

  const syncNavActiveState = (idx) => {
    desktopAssignmentLinks.forEach((link, linkIdx) => {
      const isActive = linkIdx === idx;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    mobileAssignmentLinks.forEach((link, linkIdx) => {
      const isActive = linkIdx === idx;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const renderArticle = (idx) => {
    const project = projects[idx];
    if (!project) return;

    const isCompleted = project.status === "completed";
    const evidenceTags = (project.evidence || []).filter(
      (entry) => typeof entry === "string" && entry.trim(),
    );

    document.title = `${project.category}: ${project.title} | ${siteConfig.author}`;

    const topBar = el(
      "div",
      {
        className:
          "flex flex-wrap items-center justify-between gap-3 mb-6",
      },
      el(
        "a",
        {
          className:
            "inline-flex items-center gap-2 text-sm font-medium text-burgundy hover:text-terracotta transition-colors no-underline",
          attrs: { href: homeProjectsUrl },
        },
        createIcon("arrow-left", "w-4 h-4"),
        el("span", { text: readerLabels.projectsListLabel || "Danh sách bài tập" }),
      ),
      el(
        "div",
        { className: "flex items-center gap-2" },
        el("span", {
          className: "journal-badge bg-white text-xs font-semibold tabular-nums",
          text: `${idx + 1} / ${totalCount}`,
        }),
      ),
    );

    const headerMeta = el(
      "div",
      { className: "flex flex-wrap items-center gap-2.5" },
      el("span", {
        className:
          "inline-flex items-center px-3.5 py-1 rounded-full bg-blush border border-dusty-rose/80 text-xs sm:text-sm font-semibold tracking-wide text-burgundy",
        text: project.category,
      }),
      createStatusPill(isCompleted, statusLabels),
    );

    const articleHeader = el(
      "header",
      { className: "space-y-4 pb-6 border-b border-border" },
      headerMeta,
      el("h1", {
        className:
          "font-display text-2xl sm:text-3xl md:text-[38px] font-semibold text-burgundy leading-tight",
        text: project.title,
        attrs: { id: "project-page-title" },
      }),
      project.description
        ? el("p", {
            className: "text-base sm:text-[17px] text-text leading-relaxed max-w-3xl",
            text: project.description,
          })
        : null,
      evidenceTags.length > 0
        ? el(
            "div",
            { className: "flex flex-wrap gap-2 pt-1" },
            evidenceTags.map((tag) =>
              el("span", {
                className: "journal-badge text-xs",
                text: tag,
              }),
            ),
          )
        : null,
    );

    const bodySections = el("div", { className: "space-y-6 pt-6" });

    if (isSafeUrl(project.image)) {
      bodySections.appendChild(
        el(
          "div",
          {
            className:
              "max-h-[420px] rounded-2xl overflow-hidden border border-border bg-ivory flex items-center justify-center",
          },
          el("img", {
            className: "w-full h-auto max-h-[420px] object-cover object-center",
            attrs: {
              src: project.image,
              alt: project.imageAlt || project.title,
              decoding: "async",
            },
          }),
        ),
      );
    } else if (readerLabels.pendingImageNote) {
      bodySections.appendChild(
        el(
          "div",
          {
            className:
              "rounded-2xl border border-dashed border-dusty-rose bg-ivory/80 px-4 py-3.5 flex items-center gap-2.5 text-xs sm:text-sm text-muted",
          },
          createIcon("file-text", "w-4 h-4 text-rose shrink-0"),
          el("span", { text: readerLabels.pendingImageNote }),
        ),
      );
    }

    if (isSafeUrl(project.detailUrl)) {
      bodySections.appendChild(
        el(
          "div",
          {},
          el(
            "a",
            {
              className: "btn-secondary text-sm",
              attrs: {
                href: project.detailUrl,
                target: "_blank",
                rel: "noopener noreferrer",
              },
            },
            el("span", {
              text:
                readerLabels.externalResourceLabel ||
                projectsSection.detailButtonLabel,
            }),
            createIcon("external-link", "w-4 h-4"),
          ),
        ),
      );
    }

    const detailBlocks = Array.isArray(project.details) ? project.details : [];
    if (detailBlocks.length > 0) {
      detailBlocks.forEach((block) => {
        bodySections.appendChild(renderDetailBlock(block));
      });
    } else {
      bodySections.appendChild(
        el("p", {
          className: "text-sm text-muted italic",
          text: projectsSection.pendingDetailNote,
        }),
      );
    }

    const prevProject = idx > 0 ? projects[idx - 1] : null;
    const nextProject = idx < totalCount - 1 ? projects[idx + 1] : null;

    const prevControl = prevProject
      ? el(
          "a",
          {
            className:
              "btn-secondary order-1 w-full sm:w-auto sm:justify-self-start text-xs sm:text-sm px-3 sm:px-5 whitespace-nowrap no-underline",
            attrs: {
              href: getProjectPageUrl(prevProject.id),
              "aria-label": `${readerLabels.prevLabel || "Bài trước"}: ${prevProject.title}`,
            },
            on: {
              click: (event) => {
                if (isModifiedClick(event)) return;
                event.preventDefault();
                selectProject(idx - 1, {
                  pushHistory: true,
                  scrollTopOnSwitch: true,
                });
              },
            },
          },
          createIcon("arrow-left", "w-4 h-4 shrink-0"),
          el("span", { text: readerLabels.prevLabel || "Bài trước" }),
        )
      : el(
          "button",
          {
            className:
              "btn-secondary order-1 w-full sm:w-auto sm:justify-self-start text-xs sm:text-sm px-3 sm:px-5 whitespace-nowrap",
            attrs: { type: "button", disabled: true },
          },
          createIcon("arrow-left", "w-4 h-4 shrink-0"),
          el("span", { text: readerLabels.prevLabel || "Bài trước" }),
        );

    const nextControl = nextProject
      ? el(
          "a",
          {
            className:
              "btn-primary order-2 sm:order-3 w-full sm:w-auto sm:justify-self-end text-xs sm:text-sm px-3 sm:px-5 whitespace-nowrap no-underline",
            attrs: {
              href: getProjectPageUrl(nextProject.id),
              "aria-label": `${readerLabels.nextLabel || "Bài tiếp theo"}: ${nextProject.title}`,
            },
            on: {
              click: (event) => {
                if (isModifiedClick(event)) return;
                event.preventDefault();
                selectProject(idx + 1, {
                  pushHistory: true,
                  scrollTopOnSwitch: true,
                });
              },
            },
          },
          el("span", { text: readerLabels.nextLabel || "Bài tiếp theo" }),
          createIcon("arrow-right", "w-4 h-4 shrink-0"),
        )
      : el(
          "button",
          {
            className:
              "btn-primary order-2 sm:order-3 w-full sm:w-auto sm:justify-self-end text-xs sm:text-sm px-3 sm:px-5 whitespace-nowrap",
            attrs: { type: "button", disabled: true },
          },
          el("span", { text: readerLabels.nextLabel || "Bài tiếp theo" }),
          createIcon("arrow-right", "w-4 h-4 shrink-0"),
        );

    const bottomHomeControl = el(
      "a",
      {
        className:
          "order-3 col-span-2 justify-self-center sm:order-2 sm:col-span-1 inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2 rounded-full border border-border bg-ivory/90 text-xs sm:text-sm font-medium text-burgundy hover:bg-blush hover:border-dusty-rose transition-colors whitespace-nowrap no-underline",
        attrs: { href: homeUrl },
      },
      createIcon("home", "w-4 h-4 shrink-0"),
      el("span", { text: readerLabels.homeLabel || "Về trang chủ" }),
    );

    const bottomNav = el(
      "nav",
      {
        className:
          "mt-8 pt-6 border-t border-border grid grid-cols-2 gap-3 sm:grid-cols-3 sm:items-center",
        attrs: { "aria-label": "Chuyển bài tập trước hoặc tiếp theo" },
      },
      prevControl,
      nextControl,
      bottomHomeControl,
    );

    const articleCard = el(
      "article",
      {
        className:
          "journal-card project-article-card p-6 sm:p-9 md:p-11",
      },
      articleHeader,
      bodySections,
      bottomNav,
    );

    clearElement(main);
    main.className =
      "section-surface--ivory min-h-[calc(100vh-180px)] py-8 sm:py-12";
    main.appendChild(
      el(
        "div",
        { className: "journal-container" },
        el(
          "div",
          { className: "max-w-4xl mx-auto" },
          topBar,
          articleCard,
        ),
      ),
    );
  };

  function selectProject(
    idx,
    { pushHistory = false, scrollTopOnSwitch = false } = {},
  ) {
    const clampedIdx = Math.max(0, Math.min(totalCount - 1, idx));
    activeIndex = clampedIdx;
    const targetProject = projects[clampedIdx];

    syncNavActiveState(clampedIdx);
    renderArticle(clampedIdx);

    if (pushHistory && targetProject) {
      try {
        window.history.pushState(
          { projectId: targetProject.id },
          "",
          getProjectPageUrl(targetProject.id),
        );
      } catch {
        // Ignore history push errors
      }
    }

    if (scrollTopOnSwitch) {
      scrollToTop();
    }
  }

  window.addEventListener("popstate", () => {
    selectProject(resolveProjectIndexFromUrl(), {
      pushHistory: false,
      scrollTopOnSwitch: true,
    });
  });

  renderScrollProgress();
  selectProject(activeIndex);
  renderFooter();
  renderBackToTop();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initProjectPage);
} else {
  initProjectPage();
}
