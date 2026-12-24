import { projects, projectsSection } from "../data/projects.js";
import {
  clearElement,
  createIcon,
  createSectionHeading,
  el,
} from "../utils/dom.js";
import {
  createStatusPill,
  getProjectImages,
  getProjectPageUrl,
} from "../utils/project-detail.js";
import { prefersReducedMotion } from "../utils/scroll.js";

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
 * - Bấm vào bất kỳ thẻ nào sẽ chuyển sang trang chi tiết bài tập (project.html?id=...).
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
  let suppressCardClickUntil = 0;

  const projectSlides = projects.map((project) => {
    const isCompleted = project.status === "completed";
    const evidenceList = (project.evidence || []).filter(
      (entry) => typeof entry === "string" && entry.trim(),
    );
    const projectImages = getProjectImages(project);
    const coverImage = projectImages[0];
    const detailHref = getProjectPageUrl(project.id);

    const statusBadge = createStatusPill(isCompleted, statusLabels);

    const mediaPreview = coverImage
      ? el(
          "div",
          {
            className:
              "relative h-[176px] sm:h-[190px] w-full shrink-0 rounded-xl overflow-hidden border border-border bg-ivory",
          },
          el("img", {
            className: "w-full h-full object-cover object-center",
            attrs: {
              src: coverImage.src,
              alt: coverImage.alt,
              loading: "lazy",
              decoding: "async",
              draggable: "false",
            },
          }),
          projectImages.length > 1
            ? el("span", {
                className:
                  "absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-white/92 border border-dusty-rose/80 text-[11px] font-semibold text-burgundy shadow-xs",
                text: `${projectImages.length} ${readerLabels.photoCountSuffix || "ảnh"}`,
              })
            : null,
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

    const openLink = el(
      "a",
      {
        className:
          "btn-secondary text-xs sm:text-sm w-full justify-between shrink-0 no-underline",
        attrs: {
          href: detailHref,
          "aria-label": `${projectsSection.detailButtonLabel}: ${project.title}`,
        },
        on: {
          click: (event) => {
            if (performance.now() < suppressCardClickUntil) {
              event.preventDefault();
            }
          },
        },
      },
      el("span", {
        className: "truncate",
        text: projectsSection.detailButtonLabel,
      }),
      createIcon("arrow-right", "w-4 h-4 shrink-0"),
    );

    const cardArticle = el(
      "article",
      {
        className:
          "journal-card p-5 sm:p-6 flex flex-col justify-between gap-4 w-full h-[515px] sm:h-[535px] overflow-hidden cursor-pointer",
        on: {
          click: (event) => {
            if (event.target.closest("a, button")) return;
            if (performance.now() < suppressCardClickUntil) return;
            window.location.assign(detailHref);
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
      openLink,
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
    if (event.target.closest("a, button")) return;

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
}
