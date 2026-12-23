import { goals, goalsSection } from "../data/goals.js";
import {
  clearElement,
  createIcon,
  createRibbonAccent,
  createSectionHeading,
  el,
  isSafeUrl,
} from "../utils/dom.js";

/**
 * Render section My Goals (#goals) theo bố cục so le:
 * - Desktop: 3 thẻ mục tiêu bên trái, tiêu đề & định hướng bên phải.
 */
export function renderGoals() {
  const section = document.querySelector("#goals");
  if (!section) return;

  clearElement(section);

  const heading = createSectionHeading({
    eyebrow: goalsSection.eyebrow,
    title: goalsSection.title,
    subtitle: goalsSection.subtitle,
    headingId: "goals-heading",
  });
  heading.classList.remove("mb-10", "md:mb-12");

  const optionalImage = isSafeUrl(goalsSection.image)
    ? el(
        "div",
        { className: "editorial-media-frame max-h-[380px] bg-white flex items-center justify-center" },
        el("img", {
          className: "w-full h-auto max-h-[380px] object-cover object-center",
          attrs: {
            src: goalsSection.image,
            alt: goalsSection.imageAlt || goalsSection.title,
            loading: "lazy",
            decoding: "async",
          },
        }),
      )
    : null;

  const directionNote = el(
    "div",
    {
      className: "journal-card journal-card--blush p-6 space-y-3",
      dataset: { reveal: "" },
    },
    el(
      "div",
      { className: "flex items-center justify-between gap-3" },
      el("span", {
        className: "journal-badge bg-white",
        text: goalsSection.cardBadge,
      }),
      createRibbonAccent("w-8 h-8"),
    ),
    optionalImage,
    goalsSection.cardDescription
      ? el("p", {
          className: "text-sm text-text leading-relaxed",
          text: goalsSection.cardDescription,
        })
      : null,
  );

  const contentColumn = el(
    "div",
    { className: "editorial-split__content space-y-6" },
    heading,
    directionNote,
  );

  const goalCards = goals.map((goal, index) =>
    el(
      "article",
      {
        className:
          "journal-card p-6 flex flex-col sm:flex-row sm:items-start gap-4",
      },
      el(
        "span",
        {
          className:
            "inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blush border border-dusty-rose/70 text-burgundy shrink-0",
          attrs: { "aria-hidden": "true" },
        },
        createIcon(goal.icon, "w-5 h-5"),
      ),
      el(
        "div",
        { className: "space-y-1.5" },
        el("p", {
          className:
            "text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta",
          text: `${goalsSection.itemPrefix} 0${index + 1}`,
        }),
        el("h3", {
          className: "font-display text-xl font-semibold text-burgundy",
          text: goal.title,
        }),
        goal.description
          ? el("p", {
              className: "text-sm md:text-[15px] text-text leading-relaxed",
              text: goal.description,
            })
          : null,
      ),
    ),
  );

  const mediaColumn = el(
    "div",
    {
      className: "editorial-split__media space-y-4",
      dataset: { reveal: "" },
    },
    goalCards,
  );

  section.appendChild(
    el(
      "div",
      { className: "journal-container" },
      el(
        "div",
        {
          className:
            "editorial-split editorial-split--7-5 editorial-split--reversed",
        },
        contentColumn,
        mediaColumn,
      ),
    ),
  );
}
