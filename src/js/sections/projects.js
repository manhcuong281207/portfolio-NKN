import { projects, projectsSection } from "../data/projects.js";
import {
  clearElement,
  createIcon,
  createSectionHeading,
  el,
  isSafeUrl,
} from "../utils/dom.js";
import { prefersReducedMotion } from "../utils/scroll.js";

let cachedDisplayTransitionSupport;

function canTransitionDisplay() {
  if (cachedDisplayTransitionSupport !== undefined) {
    return cachedDisplayTransitionSupport;
  }
  if (
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    cachedDisplayTransitionSupport = false;
    return false;
  }

  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedDisplayTransitionSupport = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedDisplayTransitionSupport;
}

function supportsTopLayerExit() {
  return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
}

/**
 * Tạo nội dung chi tiết cho từng khối bên trong trang đọc bài tập.
 */
function renderDetailBlock(block) {
  const sectionNode = el("section", { className: "space-y-4" });

  if (block.heading) {
    sectionNode.appendChild(
      el("h2", {
        className:
          "font-display text-xl sm:text-2xl font-semibold text-burgundy pt-2",
        text: block.heading,
      }),
    );
  }

  if (Array.isArray(block.paragraphs)) {
    for (const p of block.paragraphs) {
      if (typeof p === "string" && p.trim()) {
        sectionNode.appendChild(
          el("p", {
            className: "text-[15px] text-text leading-relaxed",
            text: p,
          }),
        );
      }
    }
  }

  if (block.callout) {
    const calloutLines = (block.callout.lines || []).filter(
      (line) => typeof line === "string" && line.trim(),
    );
    sectionNode.appendChild(
      el(
        "div",
        {
          className:
            "rounded-2xl border border-dusty-rose/80 bg-blush/55 p-4 sm:p-5 space-y-2.5",
        },
        block.callout.title
          ? el("p", {
              className: "text-sm font-semibold text-burgundy",
              text: block.callout.title,
            })
          : null,
        el(
          "div",
          { className: "space-y-1.5 text-sm text-text leading-relaxed" },
          calloutLines.map((line) => el("p", { className: "m-0", text: line })),
        ),
      ),
    );
  }

  const buildList = (items, ordered) => {
    const listEl = el(ordered ? "ol" : "ul", {
      className: ordered
        ? "space-y-2.5 pl-5 list-decimal text-[15px] text-text leading-relaxed"
        : "space-y-2.5 pl-5 list-disc text-[15px] text-text leading-relaxed",
    });

    for (const entry of items) {
      if (typeof entry === "string") {
        listEl.appendChild(el("li", { text: entry }));
      } else if (entry && typeof entry === "object") {
        listEl.appendChild(
          el(
            "li",
            {},
            entry.label
              ? el("strong", {
                  className: "font-semibold text-burgundy",
                  text: `${entry.label} `,
                })
              : null,
            el("span", { text: entry.text || "" }),
          ),
        );
      }
    }
    return listEl;
  };

  if (Array.isArray(block.orderedList) && block.orderedList.length > 0) {
    sectionNode.appendChild(buildList(block.orderedList, true));
  }

  if (Array.isArray(block.list) && block.list.length > 0) {
    sectionNode.appendChild(buildList(block.list, false));
  }

  if (block.table && Array.isArray(block.table.headers)) {
    const thead = el(
      "thead",
      {},
      el(
        "tr",
        {},
        block.table.headers.map((headerText) =>
          el("th", {
            attrs: { scope: "col" },
            text: headerText,
          }),
        ),
      ),
    );

    const tbody = el(
      "tbody",
      {},
      (block.table.rows || []).map((row) =>
        el(
          "tr",
          {},
          row.map((cell, cellIdx) =>
            cellIdx === 0
              ? el("td", {
                  className: "font-medium text-burgundy",
                  text: cell,
                })
              : el("td", { text: cell }),
          ),
        ),
      ),
    );

    sectionNode.appendChild(
      el(
        "div",
        {
          className:
            "overflow-x-auto rounded-2xl border border-border bg-white shadow-xs",
        },
        el("table", { className: "project-reader-table" }, thead, tbody),
      ),
    );
  }

  return sectionNode;
}

/**
 * Xác định số thẻ hiển thị rõ và bước nhảy theo kích thước màn hình.
 * - Desktop (>= 1024px): 3 thẻ rõ + 1 thẻ mờ kế bên, trượt 2 thẻ/lần.
 * - Tablet (768px–1023px): 2 thẻ rõ + 1 thẻ mờ kế bên, trượt 2 thẻ/lần.
 * - Mobile (< 768px): 1 thẻ rõ + 1 thẻ mờ kế bên, trượt 1 thẻ/lần.
 */
function getSliderMetrics() {
  const width = window.innerWidth;
  if (width >= 1024) {
    return { visibleCount: 3, stepCount: 2 };
  }
  if (width >= 768) {
    return { visibleCount: 2, stepCount: 2 };
  }
  return { visibleCount: 1, stepCount: 1 };
}

/**
 * Render section Academic Projects (#projects):
 * - Dạng ray trượt ngang (3 thẻ rõ + 1 thẻ mờ trên desktop), hỗ trợ kéo ngang hoặc bấm nút Next.
 * - Mỗi lần kéo/bấm Next trượt 2 thẻ (trên desktop/tablet) cho đến cuối danh sách.
 * - Bấm vào bất kỳ thẻ nào sẽ mở trang chi tiết bài tập (<dialog>).
 */
export function renderProjects() {
  const section = document.querySelector("#projects");
  if (!section) return;

  clearElement(section);

  const totalCount = projects.length;
  const completedCount = projects.filter(
    (item) => item.status === "completed",
  ).length;

  const heading = createSectionHeading({
    eyebrow: projectsSection.eyebrow,
    title: projectsSection.title,
    subtitle: projectsSection.subtitle,
    headingId: "projects-heading",
  });
  heading.classList.remove("mb-10", "md:mb-12");

  const statusCard = el(
    "div",
    {
      className: "journal-card journal-card--blush p-6 md:p-7 space-y-4",
      dataset: { reveal: "" },
    },
    el(
      "div",
      { className: "flex items-center justify-between gap-3" },
      el("span", {
        className: "journal-badge bg-white",
        text: projectsSection.progressBadge,
      }),
      createIcon("file-text", "w-5 h-5 text-burgundy"),
    ),
    el(
      "div",
      { className: "flex items-baseline gap-2" },
      el("span", {
        className:
          "font-display text-3xl md:text-4xl font-semibold text-burgundy",
        text: `${completedCount}/${totalCount}`,
      }),
      el("span", {
        className: "text-sm text-muted",
        text: projectsSection.progressSuffix,
      }),
    ),
    projectsSection.progressDescription
      ? el("p", {
          className: "text-sm text-text leading-relaxed",
          text: projectsSection.progressDescription,
        })
      : null,
  );

  const headerSplit = el(
    "div",
    { className: "editorial-split editorial-split--7-5" },
    el("div", { className: "editorial-split__content" }, heading),
    el("div", { className: "editorial-split__media" }, statusCard),
  );

  const statusLabels = projectsSection.statusLabels || {};
  const sliderLabels = projectsSection.mobileControls || {};
  const readerLabels = projectsSection.reader || {};
  let startIndex = 0;
  let currentOffsetPx = 0;
  let readerIndex = 0;
  let lastTriggerButton = null;
  let suppressCardClickUntil = 0;

  // Xây dựng trang đọc chi tiết bài tập (<dialog>)
  const existingDialog = document.querySelector("#project-reader-dialog");
  if (existingDialog) existingDialog.remove();

  const readerBadge = el("span", {
    className:
      "inline-flex items-center px-3 py-1 rounded-full bg-blush border border-dusty-rose/70 text-xs sm:text-sm font-semibold tracking-wide text-burgundy whitespace-nowrap",
  });
  const readerStatusSlot = el("span", { className: "inline-flex" });
  const readerBody = el("div", {
    className: "flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7 space-y-6",
  });
  const readerPrevBtn = el(
    "button",
    {
      className: "btn-secondary text-xs sm:text-sm px-4",
      attrs: { type: "button" },
    },
    createIcon("arrow-left", "w-4 h-4"),
    el("span", { text: readerLabels.prevLabel || "Bài trước" }),
  );
  const readerNextBtn = el(
    "button",
    {
      className: "btn-primary text-xs sm:text-sm px-4",
      attrs: { type: "button" },
    },
    el("span", { text: readerLabels.nextLabel || "Bài tiếp theo" }),
    createIcon("arrow-right", "w-4 h-4"),
  );
  const readerCounter = el("span", {
    className: "text-xs sm:text-sm font-medium text-burgundy tabular-nums",
  });

  const readerCloseBtn = el(
    "button",
    {
      className:
        "inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded-full border border-border bg-white text-sm font-medium text-burgundy hover:bg-blush transition-colors cursor-pointer",
      attrs: {
        type: "button",
        "aria-label": readerLabels.closeAriaLabel || "Đóng",
      },
    },
    createIcon("x", "w-4 h-4"),
    el("span", { text: readerLabels.closeLabel || "Đóng" }),
  );

  const readerDialog = el(
    "dialog",
    {
      className: "project-reader-dialog",
      attrs: {
        id: "project-reader-dialog",
        "aria-labelledby": "project-reader-title",
      },
    },
    el(
      "div",
      {
        className:
          "flex items-center justify-between gap-3 px-5 py-4 sm:px-8 bg-white/95 border-b border-border shrink-0",
      },
      el(
        "div",
        { className: "flex flex-wrap items-center gap-2.5 min-w-0" },
        readerBadge,
        readerStatusSlot,
      ),
      readerCloseBtn,
    ),
    readerBody,
    el(
      "div",
      {
        className:
          "flex items-center justify-between gap-3 px-5 py-3.5 sm:px-8 bg-white/95 border-t border-border shrink-0",
      },
      readerPrevBtn,
      readerCounter,
      readerNextBtn,
    ),
  );

  document.body.appendChild(readerDialog);

  const createStatusPill = (isCompleted) =>
    el(
      "span",
      {
        className: isCompleted
          ? "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blush border border-terracotta/60 text-burgundy text-xs font-medium whitespace-nowrap"
          : "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory border border-border text-muted text-xs font-medium whitespace-nowrap",
      },
      createIcon(isCompleted ? "check-circle" : "clock", "w-3.5 h-3.5"),
      el("span", {
        text: isCompleted
          ? statusLabels.completed || "Completed"
          : statusLabels.comingSoon || "Coming Soon",
      }),
    );

  const populateReader = (idx) => {
    const project = projects[idx];
    if (!project) return;
    readerIndex = idx;

    const isCompleted = project.status === "completed";
    readerBadge.textContent = project.category;
    clearElement(readerStatusSlot);
    readerStatusSlot.appendChild(createStatusPill(isCompleted));

    clearElement(readerBody);

    const evidenceTags = (project.evidence || []).filter(
      (entry) => typeof entry === "string" && entry.trim(),
    );

    const headerBlock = el(
      "div",
      { className: "space-y-3" },
      el("h1", {
        className:
          "font-display text-2xl sm:text-3xl md:text-[34px] font-semibold text-burgundy leading-tight",
        text: project.title,
        attrs: { id: "project-reader-title" },
      }),
      project.description
        ? el("p", {
            className: "text-base text-text leading-relaxed",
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

    readerBody.appendChild(headerBlock);

    if (isSafeUrl(project.image)) {
      readerBody.appendChild(
        el(
          "div",
          {
            className:
              "max-h-[340px] rounded-2xl overflow-hidden border border-border bg-white flex items-center justify-center",
          },
          el("img", {
            className: "w-full h-auto max-h-[340px] object-cover object-center",
            attrs: {
              src: project.image,
              alt: project.imageAlt || project.title,
              decoding: "async",
            },
          }),
        ),
      );
    } else if (readerLabels.pendingImageNote) {
      readerBody.appendChild(
        el(
          "div",
          {
            className:
              "rounded-2xl border border-dashed border-dusty-rose bg-white/70 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-muted",
          },
          createIcon("file-text", "w-4 h-4 text-rose shrink-0"),
          el("span", { text: readerLabels.pendingImageNote }),
        ),
      );
    }

    if (isSafeUrl(project.detailUrl)) {
      readerBody.appendChild(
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
            el("span", { text: projectsSection.detailButtonLabel }),
            createIcon("external-link", "w-4 h-4"),
          ),
        ),
      );
    }

    const detailBlocks = Array.isArray(project.details) ? project.details : [];
    if (detailBlocks.length > 0) {
      detailBlocks.forEach((block) => {
        readerBody.appendChild(renderDetailBlock(block));
      });
    } else {
      readerBody.appendChild(
        el("p", {
          className: "text-sm text-muted italic",
          text: projectsSection.pendingDetailNote,
        }),
      );
    }

    readerBody.scrollTop = 0;
    readerCounter.textContent = `${readerIndex + 1} / ${totalCount}`;
    readerPrevBtn.disabled = readerIndex <= 0;
    readerNextBtn.disabled = readerIndex >= totalCount - 1;
  };

  const openProjectDetail = (idx, triggerBtn = null) => {
    const project = projects[idx];
    if (!project) return;

    lastTriggerButton = triggerBtn;
    readerDialog.removeAttribute("data-closing");
    populateReader(idx);

    if (!readerDialog.open) {
      readerDialog.showModal();
    }

    try {
      window.history.replaceState(null, "", `#project=${project.id}`);
    } catch {
      // Ignore history errors
    }
  };

  const closeProjectDetail = async () => {
    if (!readerDialog.open) return;

    if (!supportsTopLayerExit()) {
      readerDialog.setAttribute("data-closing", "");
      const animations = readerDialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => window.setTimeout(resolve, 400)),
        ]);
      }
      if (!readerDialog.hasAttribute("data-closing")) return;
      readerDialog.removeAttribute("data-closing");
    }

    readerDialog.close();

    try {
      if (window.location.hash.startsWith("#project=")) {
        window.history.replaceState(null, "", "#projects");
      }
    } catch {
      // Ignore history errors
    }

    if (lastTriggerButton && lastTriggerButton.isConnected) {
      lastTriggerButton.focus();
    }
  };

  readerCloseBtn.addEventListener("click", closeProjectDetail);
  readerPrevBtn.addEventListener("click", () => {
    if (readerIndex > 0) {
      const nextIdx = readerIndex - 1;
      populateReader(nextIdx);
      try {
        window.history.replaceState(null, "", `#project=${projects[nextIdx].id}`);
      } catch {
        // Ignore history errors
      }
    }
  });
  readerNextBtn.addEventListener("click", () => {
    if (readerIndex < totalCount - 1) {
      const nextIdx = readerIndex + 1;
      populateReader(nextIdx);
      try {
        window.history.replaceState(null, "", `#project=${projects[nextIdx].id}`);
      } catch {
        // Ignore history errors
      }
    }
  });

  readerDialog.addEventListener("click", (event) => {
    if (event.target === readerDialog) {
      closeProjectDetail();
    }
  });

  readerDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeProjectDetail();
  });

  const projectSlides = projects.map((project, index) => {
    const isCompleted = project.status === "completed";
    const evidenceList = (project.evidence || []).filter(
      (entry) => typeof entry === "string" && entry.trim(),
    );

    const statusBadge = createStatusPill(isCompleted);

    const mediaPreview = isSafeUrl(project.image)
      ? el(
          "div",
          {
            className:
              "h-[176px] sm:h-[190px] w-full shrink-0 rounded-xl overflow-hidden border border-border bg-ivory",
          },
          el("img", {
            className: "w-full h-full object-cover object-center",
            attrs: {
              src: project.image,
              alt: project.imageAlt || project.title,
              loading: "lazy",
              decoding: "async",
              draggable: "false",
            },
          }),
        )
      : el(
          "div",
          {
            className:
              "h-[176px] sm:h-[190px] w-full shrink-0 rounded-xl border border-dashed border-dusty-rose bg-ivory/75 flex flex-col items-center justify-center p-4 text-center gap-2",
            attrs: { "aria-hidden": "true" },
          },
          createIcon("file-text", "w-6 h-6 text-rose"),
          el("span", {
            className: "text-xs font-medium text-muted",
            text: `${projectsSection.mediaPlaceholderPrefix} ${project.category}`,
          }),
        );

    const openBtn = el(
      "button",
      {
        className:
          "btn-secondary text-xs sm:text-sm w-full justify-between shrink-0",
        attrs: {
          type: "button",
          "aria-label": `${projectsSection.detailButtonLabel}: ${project.title}`,
        },
        on: {
          click: (event) => {
            event.stopPropagation();
            if (performance.now() < suppressCardClickUntil) return;
            openProjectDetail(index, event.currentTarget);
          },
        },
      },
      el("span", { className: "truncate", text: projectsSection.detailButtonLabel }),
      createIcon("arrow-right", "w-4 h-4 shrink-0"),
    );

    const cardArticle = el(
      "article",
      {
        className:
          "journal-card p-5 sm:p-6 flex flex-col justify-between gap-4 w-full h-[515px] sm:h-[535px] overflow-hidden cursor-pointer",
        on: {
          click: () => {
            if (performance.now() < suppressCardClickUntil) return;
            openProjectDetail(index, openBtn);
          },
        },
      },
      el(
        "div",
        { className: "flex flex-col gap-3.5 min-h-0 flex-1 overflow-hidden" },
        el(
          "div",
          { className: "flex items-center justify-between gap-2 min-h-[28px] shrink-0" },
          el("span", {
            className:
              "inline-flex items-center px-3 py-1 rounded-full bg-blush/80 border border-dusty-rose/70 text-xs sm:text-[13px] font-semibold tracking-wide text-burgundy truncate",
            text: project.category,
          }),
          statusBadge,
        ),
        mediaPreview,
        el(
          "div",
          { className: "space-y-2 min-h-0 flex-1 overflow-hidden" },
          el("h3", {
            className:
              "font-display text-lg md:text-xl font-semibold text-burgundy leading-snug line-clamp-2 min-h-[3.15rem]",
            text: project.title,
          }),
          project.description
            ? el("p", {
                className: "text-sm text-text leading-relaxed line-clamp-3",
                text: project.description,
              })
            : null,
        ),
        el(
          "div",
          { className: "h-[28px] shrink-0 overflow-hidden" },
          evidenceList.length > 0
            ? el(
                "ul",
                { className: "flex flex-nowrap gap-1.5 list-none m-0 p-0 overflow-hidden" },
                evidenceList.map((tag) =>
                  el("li", {
                    className:
                      "px-2.5 py-0.5 rounded-full bg-blush/70 text-[11px] font-medium text-burgundy whitespace-nowrap truncate max-w-[140px]",
                    text: tag,
                  }),
                ),
              )
            : null,
        ),
      ),
      openBtn,
    );

    return el(
      "li",
      { className: "project-slide flex" },
      cardArticle,
    );
  });

  const sliderTrack = el(
    "ul",
    {
      className: "projects-slider__track list-none m-0 p-0",
    },
    projectSlides,
  );

  const sliderViewport = el(
    "div",
    {
      className: "projects-slider__viewport",
      attrs: {
        role: "region",
        "aria-label": sliderLabels.regionAriaLabel || "Thanh trượt bài tập",
        tabindex: "0",
      },
    },
    sliderTrack,
  );

  const prevBtn = el(
    "button",
    {
      className: "btn-secondary text-sm px-4",
      attrs: {
        type: "button",
        "aria-label": sliderLabels.prevAriaLabel || "Trượt về trước",
      },
    },
    createIcon("arrow-left", "w-4 h-4"),
    el("span", { text: sliderLabels.prevLabel || "Bài trước" }),
  );

  const nextBtn = el(
    "button",
    {
      className: "btn-primary text-sm px-5",
      attrs: {
        type: "button",
        "aria-label": sliderLabels.nextAriaLabel || "Trượt tiếp",
      },
    },
    el("span", { text: sliderLabels.nextLabel || "Bài tiếp theo" }),
    createIcon("arrow-right", "w-4 h-4"),
  );

  const getMaxScrollLeft = () =>
    Math.max(0, sliderViewport.scrollWidth - sliderViewport.clientWidth);

  let slideOffsets = [];
  let maxScrollLeft = 0;
  let scrollAnimId = 0;

  const measureSlides = () => {
    maxScrollLeft = getMaxScrollLeft();
    slideOffsets = projectSlides.map((slide) =>
      Math.min(slide.offsetLeft, maxScrollLeft),
    );
  };

  const getNearestStartIndex = (scrollPos) => {
    if (slideOffsets.length === 0) return 0;
    const { visibleCount } = getSliderMetrics();
    const maxStartIndex = Math.max(0, totalCount - visibleCount);
    let bestIdx = 0;
    let bestDist = Infinity;

    for (let i = 0; i <= maxStartIndex; i += 1) {
      const dist = Math.abs(slideOffsets[i] - scrollPos);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    return bestIdx;
  };

  const syncSlideStates = (activeIdx) => {
    const { visibleCount } = getSliderMetrics();
    const maxStartIndex = Math.max(0, totalCount - visibleCount);
    const clampedIdx = Math.max(0, Math.min(maxStartIndex, activeIdx));
    startIndex = clampedIdx;

    const activeStart = clampedIdx;
    const activeEnd = Math.min(totalCount - 1, clampedIdx + visibleCount - 1);

    projectSlides.forEach((slide, idx) => {
      const isPeek = idx < activeStart || idx > activeEnd;
      slide.classList.toggle("is-peek", isPeek);
    });

    const currentScroll = sliderViewport.scrollLeft;
    prevBtn.disabled = clampedIdx <= 0 && currentScroll <= 4;
    nextBtn.disabled =
      clampedIdx >= maxStartIndex || currentScroll >= maxScrollLeft - 4;
  };

  const cancelScrollAnimation = () => {
    if (scrollAnimId) {
      window.cancelAnimationFrame(scrollAnimId);
      scrollAnimId = 0;
      sliderViewport.classList.remove("is-animating");
    }
  };

  const scrollToIndex = (targetIdx, { instant = false } = {}) => {
    const { visibleCount } = getSliderMetrics();
    const maxStartIndex = Math.max(0, totalCount - visibleCount);
    const clampedIdx = Math.max(0, Math.min(maxStartIndex, targetIdx));
    const targetLeft = slideOffsets[clampedIdx] ?? 0;

    cancelScrollAnimation();
    syncSlideStates(clampedIdx);

    if (instant || prefersReducedMotion()) {
      sliderViewport.scrollLeft = targetLeft;
      return;
    }

    const startLeft = sliderViewport.scrollLeft;
    const distance = targetLeft - startLeft;
    if (Math.abs(distance) < 1) {
      sliderViewport.scrollLeft = targetLeft;
      return;
    }

    const duration = 440;
    const startTime = performance.now();
    sliderViewport.classList.add("is-animating");

    const stepScroll = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Cubic ease-out mượt mà không giật cục
      const eased = 1 - Math.pow(1 - t, 3);
      sliderViewport.scrollLeft = startLeft + distance * eased;

      if (t < 1) {
        scrollAnimId = window.requestAnimationFrame(stepScroll);
      } else {
        scrollAnimId = 0;
        sliderViewport.scrollLeft = targetLeft;
        sliderViewport.classList.remove("is-animating");
        syncSlideStates(clampedIdx);
      }
    };

    scrollAnimId = window.requestAnimationFrame(stepScroll);
  };

  const slideBySteps = (deltaDirection) => {
    const { stepCount } = getSliderMetrics();
    const currentIdx = getNearestStartIndex(sliderViewport.scrollLeft);
    scrollToIndex(currentIdx + deltaDirection * stepCount);
  };

  prevBtn.addEventListener("click", () => slideBySteps(-1));
  nextBtn.addEventListener("click", () => slideBySteps(1));

  sliderViewport.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      slideBySteps(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      slideBySteps(-1);
    }
  });

  // Cập nhật trạng thái mờ & nút khi người dùng vuốt tự nhiên trên điện thoại
  let scrollTicking = false;
  sliderViewport.addEventListener(
    "scroll",
    () => {
      if (scrollAnimId) return;
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(() => {
          syncSlideStates(getNearestStartIndex(sliderViewport.scrollLeft));
          scrollTicking = false;
        });
      }
    },
    { passive: true },
  );

  // Kéo chuột mượt trên desktop (cảm ứng trên điện thoại dùng cuộn ngang native của trình duyệt)
  let mouseDrag = null;

  sliderViewport.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    if (event.target.closest("button")) return;

    cancelScrollAnimation();
    mouseDrag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startTime: performance.now(),
      baseScrollLeft: sliderViewport.scrollLeft,
      moved: false,
      lastDx: 0,
    };
  });

  sliderViewport.addEventListener("pointermove", (event) => {
    if (!mouseDrag || event.pointerId !== mouseDrag.pointerId) return;

    const dx = event.clientX - mouseDrag.startX;
    if (!mouseDrag.moved && Math.abs(dx) > 6) {
      mouseDrag.moved = true;
      sliderViewport.classList.add("is-dragging");
      try {
        sliderViewport.setPointerCapture(event.pointerId);
      } catch {
        // Ignore if pointer capture is unsupported
      }
    }

    if (!mouseDrag.moved) return;
    mouseDrag.lastDx = dx;
    sliderViewport.scrollLeft = Math.max(
      0,
      Math.min(maxScrollLeft, mouseDrag.baseScrollLeft - dx),
    );
  });

  const endMouseDrag = (event, canceled = false) => {
    if (!mouseDrag || event.pointerId !== mouseDrag.pointerId) return;

    const { moved, lastDx, startTime, baseScrollLeft } = mouseDrag;
    mouseDrag = null;
    sliderViewport.classList.remove("is-dragging");

    try {
      if (sliderViewport.hasPointerCapture(event.pointerId)) {
        sliderViewport.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore release errors
    }

    if (!moved) return;

    suppressCardClickUntil = performance.now() + 150;

    if (canceled) {
      scrollToIndex(getNearestStartIndex(baseScrollLeft));
      return;
    }

    const elapsed = Math.max(1, performance.now() - startTime);
    const velocity = lastDx / elapsed;
    const baseIdx = getNearestStartIndex(baseScrollLeft);
    const { stepCount } = getSliderMetrics();

    if (lastDx <= -48 || velocity <= -0.35) {
      scrollToIndex(baseIdx + stepCount);
    } else if (lastDx >= 48 || velocity >= 0.35) {
      scrollToIndex(baseIdx - stepCount);
    } else {
      scrollToIndex(baseIdx);
    }
  };

  sliderViewport.addEventListener("pointerup", (event) => endMouseDrag(event, false));
  sliderViewport.addEventListener("pointercancel", (event) => endMouseDrag(event, true));

  const controlsBar = el(
    "div",
    {
      className: "mt-8 flex items-center justify-end gap-2.5",
      dataset: { reveal: "" },
    },
    prevBtn,
    nextBtn,
  );

  const sliderSection = el(
    "div",
    {
      className: "mt-4",
      dataset: { reveal: "" },
    },
    sliderViewport,
  );

  section.append(
    el(
      "div",
      { className: "journal-container" },
      headerSplit,
      controlsBar,
      sliderSection,
    ),
  );

  window.requestAnimationFrame(() => {
    measureSlides();
    scrollToIndex(startIndex, { instant: true });
  });

  let resizeTimer = null;
  window.addEventListener(
    "resize",
    () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        measureSlides();
        scrollToIndex(startIndex, { instant: true });
      }, 80);
    },
    { passive: true },
  );

  // Mở sẵn chi tiết bài tập nếu URL có #project=<id>
  const hashMatch = window.location.hash.match(/^#project=([a-zA-Z0-9_-]+)$/);
  if (hashMatch) {
    const matchedIndex = projects.findIndex((item) => item.id === hashMatch[1]);
    if (matchedIndex >= 0) {
      const { visibleCount } = getSliderMetrics();
      startIndex = Math.max(0, Math.min(matchedIndex, totalCount - visibleCount));
      window.requestAnimationFrame(() => {
        measureSlides();
        scrollToIndex(startIndex, { instant: true });
      });
      openProjectDetail(matchedIndex);
    }
  }
}
