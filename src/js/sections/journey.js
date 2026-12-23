import { journeyItems, journeySection } from "../data/journey.js";
import {
  clearElement,
  createIcon,
  createSectionHeading,
  el,
  isSafeUrl,
} from "../utils/dom.js";

/**
 * Render section My Journey (#journey) theo bố cục so le:
 * - Desktop: Timeline dọc bên trái, tiêu đề & điểm nhấn bên phải (đảo chiều so với My Skills).
 * - Mobile: Tiêu đề trước, timeline sau.
 */
export function renderJourney() {
  const section = document.querySelector("#journey");
  if (!section) return;

  clearElement(section);

  const heading = createSectionHeading({
    eyebrow: journeySection.eyebrow,
    title: journeySection.title,
    subtitle: journeySection.subtitle,
    headingId: "journey-heading",
  });
  heading.classList.remove("mb-10", "md:mb-12");

  const optionalSectionImage = isSafeUrl(journeySection.image)
    ? el(
        "div",
        { className: "editorial-media-frame max-h-[380px] bg-ivory flex items-center justify-center" },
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
      className: "journal-card p-6 space-y-3",
      dataset: { reveal: "" },
    },
    el(
      "div",
      { className: "flex items-center gap-2.5 text-terracotta" },
      createIcon("sprout", "w-5 h-5"),
      el("span", {
        className: "text-xs font-semibold uppercase tracking-[0.14em]",
        text: journeySection.cardBadge,
      }),
    ),
    optionalSectionImage,
    journeySection.cardDescription
      ? el("p", {
          className: "text-sm text-text leading-relaxed",
          text: journeySection.cardDescription,
        })
      : null,
  );

  const contentColumn = el(
    "div",
    { className: "editorial-split__content space-y-6" },
    heading,
    overviewCard,
  );

  const timelineNodes = journeyItems.map((item, index) => {
    const highlights = (item.highlights || []).filter(
      (entry) => typeof entry === "string" && entry.trim(),
    );

    const itemImage = isSafeUrl(item.image)
      ? el(
          "div",
          {
            className:
              "max-h-[360px] rounded-xl overflow-hidden border border-border bg-ivory flex items-center justify-center",
          },
          el("img", {
            className: "w-full h-auto max-h-[360px] object-cover object-center",
            attrs: {
              src: item.image,
              alt: item.imageAlt || item.title,
              loading: "lazy",
              decoding: "async",
            },
          }),
        )
      : null;

    return el(
      "li",
      { className: "relative pl-8 sm:pl-10 pb-8 last:pb-0" },
      index < journeyItems.length - 1
        ? el("span", {
            className:
              "absolute left-[11px] top-6 bottom-0 w-px bg-dusty-rose/80",
            attrs: { "aria-hidden": "true" },
          })
        : null,
      el("span", {
        className:
          "absolute left-0 top-1.5 w-6 h-6 rounded-full bg-blush border-2 border-burgundy flex items-center justify-center",
        attrs: { "aria-hidden": "true" },
      }),
      el(
        "article",
        { className: "journal-card p-5 sm:p-6 space-y-3" },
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
      ),
    );
  });

  const mediaColumn = el(
    "div",
    {
      className: "editorial-split__media",
      dataset: { reveal: "" },
    },
    el("ol", { className: "list-none m-0 p-0" }, timelineNodes),
  );

  section.appendChild(
    el(
      "div",
      { className: "journal-container" },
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
}
