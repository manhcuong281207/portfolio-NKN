import { reflection, reflectionSection } from "../data/reflection.js";
import {
  clearElement,
  createIcon,
  createRibbonAccent,
  createSectionHeading,
  el,
  isSafeUrl,
} from "../utils/dom.js";

/**
 * Render section Reflection (#reflection) theo bố cục so le:
 * - Desktop: Tổng kết bài học & khó khăn bên trái, thẻ kết luận cảm nhận bên phải.
 */
export function renderReflection() {
  const section = document.querySelector("#reflection");
  if (!section) return;

  clearElement(section);

  const heading = createSectionHeading({
    eyebrow: reflectionSection.eyebrow,
    title: reflection.title,
    subtitle: reflection.introduction || "",
    headingId: "reflection-heading",
  });
  heading.classList.remove("mb-10", "md:mb-12");

  const learnings = (reflection.learnings || []).filter(
    (item) => typeof item === "string" && item.trim(),
  );
  const challenges = (reflection.challenges || []).filter(
    (item) => typeof item === "string" && item.trim(),
  );

  const createBulletBlock = (title, items, iconName) => {
    if (items.length === 0) return null;
    return el(
      "div",
      {
        className: "journal-card p-6 space-y-3",
        dataset: { reveal: "" },
      },
      el(
        "div",
        { className: "flex items-center gap-2.5" },
        createIcon(iconName, "w-4 h-4 text-terracotta"),
        el("h3", {
          className: "font-display text-lg font-semibold text-burgundy",
          text: title,
        }),
      ),
      el(
        "ul",
        { className: "space-y-2 list-none m-0 p-0" },
        items.map((text) =>
          el(
            "li",
            {
              className:
                "flex items-start gap-2.5 text-sm md:text-[15px] text-text leading-relaxed",
            },
            el("span", {
              className:
                "mt-2 w-1.5 h-1.5 rounded-full bg-burgundy shrink-0",
              attrs: { "aria-hidden": "true" },
            }),
            el("span", { text }),
          ),
        ),
      ),
    );
  };

  const contentColumn = el(
    "div",
    { className: "editorial-split__content space-y-5" },
    heading,
    createBulletBlock(reflectionSection.learningsTitle, learnings, "sparkles"),
    createBulletBlock(reflectionSection.challengesTitle, challenges, "brain"),
  );

  const optionalImage = isSafeUrl(reflectionSection.image)
    ? el(
        "div",
        { className: "editorial-media-frame max-h-[380px] bg-ivory flex items-center justify-center" },
        el("img", {
          className: "w-full h-auto max-h-[380px] object-cover object-center",
          attrs: {
            src: reflectionSection.image,
            alt: reflectionSection.imageAlt || reflection.title,
            loading: "lazy",
            decoding: "async",
          },
        }),
      )
    : null;

  const conclusionCard = el(
    "blockquote",
    {
      className: "journal-card p-7 md:p-8 m-0 space-y-5 bg-white",
      dataset: { reveal: "" },
    },
    el(
      "div",
      { className: "flex items-center justify-between gap-3" },
      el("span", {
        className: "journal-badge",
        text: reflectionSection.conclusionBadge,
      }),
      createRibbonAccent("w-9 h-9"),
    ),
    optionalImage,
    createIcon("quote", "w-5 h-5 text-terracotta"),
    reflection.conclusion
      ? el("p", {
          className:
            "font-display italic text-lg md:text-xl text-burgundy leading-relaxed",
          text: reflection.conclusion,
        })
      : null,
    reflectionSection.conclusionFooter
      ? el("footer", {
          className: "pt-2 border-t border-border text-xs text-muted",
          text: reflectionSection.conclusionFooter,
        })
      : null,
  );

  const mediaColumn = el(
    "div",
    { className: "editorial-split__media" },
    conclusionCard,
  );

  section.appendChild(
    el(
      "div",
      { className: "journal-container" },
      el(
        "div",
        { className: "editorial-split editorial-split--7-5" },
        contentColumn,
        mediaColumn,
      ),
    ),
  );
}
