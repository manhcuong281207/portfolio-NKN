import { skillGroups, skillsSection } from "../data/skills.js";
import {
  clearElement,
  createIcon,
  createRibbonAccent,
  createSectionHeading,
  el,
  isSafeUrl,
} from "../utils/dom.js";

/**
 * Render section My Skills (#skills) theo bố cục so le:
 * - Desktop: Tiêu đề & tóm tắt định hướng bên trái, lưới 4 nhóm kỹ năng bên phải.
 */
export function renderSkills() {
  const section = document.querySelector("#skills");
  if (!section) return;

  clearElement(section);

  const heading = createSectionHeading({
    eyebrow: skillsSection.eyebrow,
    title: skillsSection.title,
    subtitle: skillsSection.subtitle,
    headingId: "skills-heading",
  });
  heading.classList.remove("mb-10", "md:mb-12");

  const optionalImage = isSafeUrl(skillsSection.image)
    ? el(
        "div",
        { className: "editorial-media-frame max-h-[380px] bg-white flex items-center justify-center" },
        el("img", {
          className: "w-full h-auto max-h-[380px] object-cover object-center",
          attrs: {
            src: skillsSection.image,
            alt: skillsSection.imageAlt || skillsSection.title,
            loading: "lazy",
            decoding: "async",
          },
        }),
      )
    : null;

  const summaryNote = el(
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
        text: `${skillGroups.length} ${skillsSection.badgeSuffix}`,
      }),
      createRibbonAccent("w-8 h-8"),
    ),
    optionalImage,
    el("p", {
      className: "font-display italic text-lg text-burgundy leading-snug",
      text: skillsSection.noteTitle,
    }),
    skillsSection.noteDescription
      ? el("p", {
          className: "text-sm text-text leading-relaxed",
          text: skillsSection.noteDescription,
        })
      : null,
  );

  const contentColumn = el(
    "div",
    { className: "editorial-split__content space-y-6" },
    heading,
    summaryNote,
  );

  const skillCards = skillGroups.map((group) => {
    const items = (group.skills || []).filter(
      (item) => typeof item === "string" && item.trim(),
    );

    return el(
      "article",
      {
        className: "journal-card p-6 flex flex-col justify-between gap-4",
      },
      el(
        "div",
        { className: "space-y-3" },
        el(
          "div",
          { className: "flex items-center gap-3" },
          el(
            "span",
            {
              className:
                "inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-blush border border-dusty-rose/70 text-burgundy shrink-0",
              attrs: { "aria-hidden": "true" },
            },
            createIcon(group.icon, "w-5 h-5"),
          ),
          el("h3", {
            className: "font-display text-xl font-semibold text-burgundy",
            text: group.title,
          }),
        ),
        group.description
          ? el("p", {
              className: "text-sm text-muted leading-relaxed",
              text: group.description,
            })
          : null,
      ),
      items.length > 0
        ? el(
            "ul",
            { className: "flex flex-wrap gap-2 list-none m-0 p-0 pt-1" },
            items.map((skill) =>
              el("li", {
                className:
                  "px-3 py-1 rounded-full bg-ivory border border-border text-xs font-medium text-text",
                text: skill,
              }),
            ),
          )
        : null,
    );
  });

  const mediaColumn = el(
    "div",
    {
      className: "editorial-split__media",
      dataset: { reveal: "" },
    },
    el(
      "div",
      { className: "grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5" },
      skillCards,
    ),
  );

  section.appendChild(
    el(
      "div",
      { className: "journal-container" },
      el(
        "div",
        { className: "editorial-split editorial-split--5-7" },
        contentColumn,
        mediaColumn,
      ),
    ),
  );
}
