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
 * Phần đầu dùng bố cục so le giới thiệu học phần, bên dưới là lưới 6 bài tập thành phần.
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

  const projectCards = projects.map((project) => {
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
              "aspect-[16/10] rounded-xl overflow-hidden border border-border bg-ivory",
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
              "aspect-[16/10] rounded-xl border border-dashed border-dusty-rose bg-ivory/75 flex flex-col items-center justify-center p-4 text-center gap-2",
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
              "btn-secondary text-xs sm:text-sm w-full justify-between",
            attrs: {
              href: project.detailUrl,
              target: "_blank",
              rel: "noopener noreferrer",
            },
          },
          el("span", { text: projectsSection.detailButtonLabel }),
          createIcon("external-link", "w-4 h-4"),
        )
      : el("p", {
          className:
            "pt-2 border-t border-border/80 text-xs text-muted italic",
          text: projectsSection.pendingDetailNote,
        });

    return el(
      "li",
      { className: "flex" },
      el(
        "article",
        {
          className:
            "journal-card p-5 sm:p-6 flex flex-col justify-between gap-4 w-full",
        },
        el(
          "div",
          { className: "space-y-4" },
          el(
            "div",
            { className: "flex items-center justify-between gap-2" },
            el("span", {
              className:
                "font-display text-sm font-semibold tracking-wider text-terracotta",
              text: `${project.number} · ${project.category}`,
            }),
            statusBadge,
          ),
          mediaPreview,
          el(
            "div",
            { className: "space-y-2" },
            el("h3", {
              className:
                "font-display text-lg md:text-xl font-semibold text-burgundy leading-snug",
              text: project.title,
            }),
            project.description
              ? el("p", {
                  className: "text-sm text-text leading-relaxed",
                  text: project.description,
                })
              : null,
          ),
          evidenceList.length > 0
            ? el(
                "ul",
                { className: "flex flex-wrap gap-1.5 list-none m-0 p-0" },
                evidenceList.map((tag) =>
                  el("li", {
                    className:
                      "px-2.5 py-0.5 rounded-full bg-blush/70 text-[11px] font-medium text-burgundy",
                    text: tag,
                  }),
                ),
              )
            : null,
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

  section.appendChild(
    el("div", { className: "journal-container" }, headerSplit, gridWrapper),
  );
}
