import { journeyItems, journeySection } from "../data/journey.js";
import {
  clearElement,
  createIcon,
  createSectionHeading,
  el,
  isSafeUrl,
} from "../utils/dom.js";
import { prefersReducedMotion } from "../utils/scroll.js";

/**
 * Render section My Journey (#journey):
 * - Desktop: Cụm tiêu đề bên phải đứng im (sticky), cụm timeline bên trái cuộn
 *   kèm đường chỉ chạy tới mốc nào mốc đó hiện ra.
 * - Nền toàn section chuyển đổi mượt mà theo ảnh của từng giai đoạn với lớp filter/scrim dịu
 *   giữ đồng bộ tông màu và bảo đảm độ tương phản chữ.
 */
export function renderJourney() {
  const section = document.querySelector("#journey");
  if (!section) return;

  clearElement(section);

  const backdropSlides = journeyItems.map((item, idx) => {
    const hasImage = isSafeUrl(item.image);
    const slideImg = hasImage
      ? el("img", {
          className: "journey-backdrop__img",
          attrs: {
            src: item.image,
            alt: "",
            loading: "lazy",
            decoding: "async",
          },
        })
      : null;

    if (slideImg && item.imageFilter) {
      slideImg.style.filter = `blur(2px) ${item.imageFilter}`;
    }

    const tintLayer = el("div", {
      className: "journey-backdrop__tint",
    });
    tintLayer.style.background =
      item.backdropTint ||
      "linear-gradient(125deg, rgb(255 249 245 / 0.45) 0%, rgb(246 229 234 / 0.5) 100%)";

    return el(
      "div",
      {
        className:
          idx === 0
            ? "journey-backdrop__slide is-active"
            : "journey-backdrop__slide",
      },
      slideImg,
      tintLayer,
    );
  });

  const backdrop = el(
    "div",
    {
      className: "journey-backdrop",
      attrs: { "aria-hidden": "true" },
    },
    el(
      "div",
      { className: "journey-backdrop__sticky" },
      backdropSlides,
      el("div", { className: "journey-backdrop__scrim" }),
    ),
  );

  const heading = createSectionHeading({
    eyebrow: journeySection.eyebrow,
    title: journeySection.title,
    subtitle: journeySection.subtitle,
    headingId: "journey-heading",
  });
  heading.classList.remove("mb-10", "md:mb-12");

  const activeStageCount = el("span", {
    className:
      "px-2.5 py-0.5 rounded-full bg-blush border border-dusty-rose/70 text-[11px] font-semibold text-burgundy tabular-nums",
    text: journeyItems.length > 0 ? `01 / 0${journeyItems.length}` : "00 / 00",
  });

  const activeStageTitle = el("p", {
    className: "text-xs sm:text-sm font-medium text-burgundy leading-snug",
    text: journeyItems[0]?.period || "",
  });

  const optionalSectionImage = isSafeUrl(journeySection.image)
    ? el(
        "div",
        {
          className:
            "editorial-media-frame max-h-[380px] bg-ivory flex items-center justify-center",
        },
        el("img", {
          className: "w-full h-auto max-h-[380px] object-cover object-center",
          attrs: {
            src: journeySection.image,
            alt: journeySection.imageAlt || journeySection.title,
            loading: "lazy",
            decoding: "async",
          },
        }),
      )
    : null;

  const overviewCard = el(
    "div",
    {
      className: "journal-card journey-card-elevated p-6 space-y-4",
      dataset: { reveal: "" },
    },
    el(
      "div",
      { className: "flex items-center justify-between gap-2.5" },
      el(
        "div",
        { className: "flex items-center gap-2 text-terracotta" },
        createIcon("sprout", "w-5 h-5"),
        el("span", {
          className: "text-xs font-semibold uppercase tracking-[0.14em]",
          text: journeySection.cardBadge,
        }),
      ),
      activeStageCount,
    ),
    optionalSectionImage,
    journeySection.cardDescription
      ? el("p", {
          className: "text-sm text-text leading-relaxed",
          text: journeySection.cardDescription,
        })
      : null,
    journeyItems.length > 0
      ? el(
          "div",
          {
            className:
              "pt-3 border-t border-border/80 flex flex-col gap-1",
          },
          el("span", {
            className:
              "text-[11px] uppercase tracking-[0.12em] text-muted",
            text: journeySection.activeStagePrefix || "Chặng đang xem",
          }),
          activeStageTitle,
        )
      : null,
  );

  // Cụm bên phải trên desktop: cố định (sticky) trong lúc cuộn qua các mốc timeline bên trái
  const contentColumn = el(
    "div",
    {
      className:
        "editorial-split__content space-y-6 lg:sticky lg:top-[104px] lg:self-start",
    },
    heading,
    overviewCard,
  );

  const trackBg = el("div", {
    className:
      "absolute left-[11px] w-[2px] rounded-full bg-dusty-rose/55 pointer-events-none",
    attrs: { "aria-hidden": "true" },
  });

  const threadActive = el("div", {
    className:
      "journey-thread-active absolute left-[11px] w-[2px] origin-top rounded-full bg-gradient-to-b from-rose via-terracotta to-burgundy pointer-events-none",
    attrs: { "aria-hidden": "true" },
  });
  threadActive.style.transform = "scaleY(0)";

  const stepRefs = [];

  const timelineNodes = journeyItems.map((item) => {
    const highlights = (item.highlights || []).filter(
      (entry) => typeof entry === "string" && entry.trim(),
    );

    const imgNode = isSafeUrl(item.image)
      ? el("img", {
          className: "w-full h-full object-cover object-center",
          attrs: {
            src: item.image,
            alt: item.imageAlt || item.title,
            loading: "lazy",
            decoding: "async",
          },
        })
      : null;

    if (imgNode && item.imageFilter) {
      imgNode.style.filter = item.imageFilter;
    }

    const itemImage = imgNode
      ? el(
          "div",
          {
            className: "journey-step__media aspect-[16/10]",
          },
          imgNode,
        )
      : null;

    const dot = el("span", {
      className:
        "journey-step__dot absolute left-0 top-1.5 w-6 h-6 rounded-full bg-blush border-2 border-burgundy/60 flex items-center justify-center z-10",
      attrs: { "aria-hidden": "true" },
    });

    const card = el(
      "article",
      {
        className:
          "journey-step__card journal-card journey-card-elevated p-5 sm:p-6 space-y-3.5",
      },
      item.period
        ? el("span", {
            className: "journal-badge",
            text: item.period,
          })
        : null,
      el("h3", {
        className: "font-display text-xl font-semibold text-burgundy",
        text: item.title,
      }),
      itemImage,
      item.description
        ? el("p", {
            className: "text-sm md:text-[15px] text-text leading-relaxed",
            text: item.description,
          })
        : null,
      highlights.length > 0
        ? el(
            "ul",
            { className: "space-y-1.5 pt-1 list-none m-0 p-0" },
            highlights.map((highlight) =>
              el(
                "li",
                {
                  className:
                    "flex items-start gap-2 text-xs sm:text-sm text-muted leading-relaxed",
                },
                el("span", {
                  className:
                    "mt-2 w-1.5 h-1.5 rounded-full bg-terracotta shrink-0",
                  attrs: { "aria-hidden": "true" },
                }),
                el("span", { text: highlight }),
              ),
            ),
          )
        : null,
    );

    const li = el(
      "li",
      { className: "journey-step relative pl-9 sm:pl-11 pb-10 sm:pb-16 last:pb-0" },
      dot,
      card,
    );

    stepRefs.push({ li, dot });
    return li;
  });

  const timelineList = el(
    "ol",
    { className: "relative list-none m-0 p-0" },
    trackBg,
    threadActive,
    timelineNodes,
  );

  const mediaColumn = el(
    "div",
    { className: "editorial-split__media" },
    timelineList,
  );

  section.append(
    backdrop,
    el(
      "div",
      { className: "journal-container relative z-10" },
      el(
        "div",
        {
          className:
            "editorial-split editorial-split--7-5 editorial-split--reversed items-start",
        },
        contentColumn,
        mediaColumn,
      ),
    ),
  );

  if (stepRefs.length === 0) return;

  let currentActiveStage = 0;

  const syncStageBackdrop = (nextStage) => {
    if (nextStage === currentActiveStage) return;
    currentActiveStage = nextStage;

    backdropSlides.forEach((slide, idx) => {
      slide.classList.toggle("is-active", idx === nextStage);
    });

    const total = journeyItems.length;
    const pad = (n) => String(n).padStart(2, "0");
    activeStageCount.textContent = `${pad(nextStage + 1)} / ${pad(total)}`;
    activeStageTitle.textContent = journeyItems[nextStage]?.period || "";
  };

  const updateTimelineThread = () => {
    const firstDot = stepRefs[0].dot;
    const lastDot = stepRefs[stepRefs.length - 1].dot;
    const olRect = timelineList.getBoundingClientRect();
    const firstRect = firstDot.getBoundingClientRect();
    const lastRect = lastDot.getBoundingClientRect();

    const trackStart = firstRect.top - olRect.top + firstRect.height / 2;
    const trackEnd = lastRect.top - olRect.top + lastRect.height / 2;
    const trackLength = Math.max(0, trackEnd - trackStart);

    trackBg.style.top = `${trackStart}px`;
    trackBg.style.height = `${trackLength}px`;
    threadActive.style.top = `${trackStart}px`;
    threadActive.style.height = `${trackLength}px`;

    if (prefersReducedMotion()) {
      threadActive.style.transform = "scaleY(1)";
      stepRefs.forEach(({ li }) => li.classList.add("is-step-visible"));
      syncStageBackdrop(0);
      return;
    }

    const needleY = window.innerHeight * 0.6;
    const firstDotCenter = firstRect.top + firstRect.height / 2;
    const drawnPx = Math.max(0, Math.min(trackLength, needleY - firstDotCenter));
    const progress = trackLength > 0 ? drawnPx / trackLength : 1;

    threadActive.style.transform = `scaleY(${progress.toFixed(4)})`;

    let highestReached = 0;
    stepRefs.forEach((step, idx) => {
      const dotRect = step.dot.getBoundingClientRect();
      const dotCenter = dotRect.top + dotRect.height / 2;
      const reached = dotCenter <= needleY + 8;
      step.li.classList.toggle("is-step-visible", reached);
      if (reached) {
        highestReached = idx;
      }
    });

    syncStageBackdrop(highestReached);
  };

  let ticking = false;
  const scheduleUpdate = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(() => {
        updateTimelineThread();
        ticking = false;
      });
    }
  };

  updateTimelineThread();
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
}
