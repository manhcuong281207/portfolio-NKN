import { projects, projectsSection } from "../data/projects.js";
import {
  clearElement,
  createIcon,
  createSectionHeading,
  el,
  isSafeUrl,
} from "../utils/dom.js";

/**
 * Render section Academic Projects (#projects):
 * - Máy tính / Tablet (>= 768px): hiển thị toàn bộ các bài tập dạng lưới.
 * - Điện thoại (< 768px): chỉ hiển thị 1 bài tại một thời điểm kèm nút chuyển bài (Next / Trước).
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
        className: "font-display text-3xl md:text-4xl font-semibold text-burgundy",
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
  const mobileLabels = projectsSection.mobileControls || {};
  let activeIndex = 0;

  const projectCards = projects.map((project, index) => {
    const isCompleted = project.status === "completed";
    const hasDetailUrl = isSafeUrl(project.detailUrl);
    const evidenceList = (project.evidence || []).filter(
      (entry) => typeof entry === "string" && entry.trim(),
    );

    const statusBadge = el(
      "span",
      {
        className: isCompleted
          ? "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blush border border-terracotta/60 text-burgundy text-xs font-medium"
          : "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory border border-border text-muted text-xs font-medium",
      },
      createIcon(isCompleted ? "check-circle" : "clock", "w-3.5 h-3.5"),
      el("span", {
        text: isCompleted
          ? statusLabels.completed || "Completed"
          : statusLabels.comingSoon || "Coming Soon",
      }),
    );

    const mediaPreview = isSafeUrl(project.image)
      ? el(
          "div",
          {
            className:
              "h-[180px] sm:h-[196px] w-full shrink-0 rounded-xl overflow-hidden border border-border bg-ivory",
          },
          el("img", {
            className: "w-full h-full object-cover object-center",
            attrs: {
              src: project.image,
              alt: project.imageAlt || project.title,
              loading: "lazy",
              decoding: "async",
            },
          }),
        )
      : el(
          "div",
          {
            className:
              "h-[180px] sm:h-[196px] w-full shrink-0 rounded-xl border border-dashed border-dusty-rose bg-ivory/75 flex flex-col items-center justify-center p-4 text-center gap-2",
            attrs: { "aria-hidden": "true" },
          },
          createIcon("file-text", "w-6 h-6 text-rose"),
          el("span", {
            className: "text-xs font-medium text-muted",
            text: `${projectsSection.mediaPlaceholderPrefix} ${project.category}`,
          }),
        );

    const footerAction = hasDetailUrl
      ? el(
          "a",
          {
            className:
              "btn-secondary text-xs sm:text-sm w-full justify-between shrink-0",
            attrs: {
              href: project.detailUrl,
              target: "_blank",
              rel: "noopener noreferrer",
            },
          },
          el("span", { className: "truncate", text: projectsSection.detailButtonLabel }),
          createIcon("external-link", "w-4 h-4 shrink-0"),
        )
      : el(
          "div",
          {
            className:
              "min-h-[44px] pt-2 border-t border-border/80 flex items-center shrink-0",
          },
          el("p", {
            className: "text-xs text-muted italic line-clamp-2",
            text: projectsSection.pendingDetailNote,
          }),
        );

    return el(
      "li",
      {
        className:
          index === 0
            ? "project-card-item is-mobile-active flex"
            : "project-card-item flex",
      },
      el(
        "article",
        {
          className:
            "journal-card p-5 sm:p-6 flex flex-col justify-between gap-4 w-full h-[520px] sm:h-[545px] overflow-hidden",
        },
        el(
          "div",
          { className: "flex flex-col gap-3.5 min-h-0 flex-1 overflow-hidden" },
          el(
            "div",
            { className: "flex items-center justify-between gap-2 min-h-[28px] shrink-0" },
            el("span", {
              className:
                "font-display text-sm font-semibold tracking-wider text-terracotta truncate",
              text: `${project.number} · ${project.category}`,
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
        footerAction,
      ),
    );
  });

  const gridWrapper = el(
    "ul",
    {
      className:
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 md:mt-12 list-none p-0",
      dataset: { reveal: "" },
    },
    projectCards,
  );

  const counterText = el("span", {
    className: "text-sm font-medium text-burgundy tabular-nums",
    text: `${activeIndex + 1} / ${totalCount}`,
    attrs: { "aria-live": "polite" },
  });

  const prevBtn = el(
    "button",
    {
      className: "btn-secondary text-sm px-4",
      attrs: {
        type: "button",
        "aria-label": mobileLabels.prevAriaLabel || "Previous",
      },
    },
    createIcon("arrow-left", "w-4 h-4"),
    el("span", { text: mobileLabels.prevLabel || "Previous" }),
  );

  const nextBtn = el(
    "button",
    {
      className: "btn-primary text-sm px-5",
      attrs: {
        type: "button",
        "aria-label": mobileLabels.nextAriaLabel || "Next",
      },
    },
    el("span", { text: mobileLabels.nextLabel || "Next" }),
    createIcon("arrow-right", "w-4 h-4"),
  );

  const syncPagerButtons = () => {
    prevBtn.disabled = activeIndex <= 0;
    nextBtn.disabled = activeIndex >= totalCount - 1;
  };

  const updateActiveCard = (nextIndex) => {
    if (totalCount === 0) return;
    const clampedIndex = Math.max(0, Math.min(totalCount - 1, nextIndex));
    if (clampedIndex === activeIndex) return;

    activeIndex = clampedIndex;

    projectCards.forEach((card, idx) => {
      const isActive = idx === activeIndex;
      card.classList.toggle("is-mobile-active", isActive);
      card.classList.toggle("is-switched", isActive);
    });

    counterText.textContent = `${activeIndex + 1} / ${totalCount}`;
    syncPagerButtons();
  };

  prevBtn.addEventListener("click", () => updateActiveCard(activeIndex - 1));
  nextBtn.addEventListener("click", () => updateActiveCard(activeIndex + 1));
  syncPagerButtons();

  const mobilePager =
    totalCount > 1
      ? el(
          "div",
          {
            className:
              "mt-5 flex md:hidden items-center justify-between gap-3",
            dataset: { reveal: "" },
          },
          prevBtn,
          counterText,
          nextBtn,
        )
      : null;

  section.appendChild(
    el(
      "div",
      { className: "journal-container" },
      headerSplit,
      gridWrapper,
      mobilePager,
    ),
  );
}
