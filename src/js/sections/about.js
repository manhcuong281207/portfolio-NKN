import { aboutSection, personalInfo, profileImages } from "../data/personal.js";
import {
  clearElement,
  createIcon,
  createRibbonAccent,
  createSectionHeading,
  el,
  isSafeUrl,
} from "../utils/dom.js";

/**
 * Render section About Me (#about) theo bố cục so le:
 * - Desktop: ảnh/trích dẫn bên trái, nội dung giới thiệu bên phải.
 * - Mobile: nội dung trước, ảnh/trích dẫn sau.
 */
export function renderAbout() {
  const about = document.querySelector("#about");
  if (!about) return;

  clearElement(about);

  const heading = createSectionHeading({
    eyebrow: aboutSection.eyebrow,
    title: aboutSection.title,
    subtitle: aboutSection.subtitle,
    headingId: "about-heading",
  });
  heading.classList.remove("mb-10", "md:mb-12");

  const metaChips = [];
  if (personalInfo.university) {
    metaChips.push(
      el(
        "span",
        { className: "journal-badge bg-ivory" },
        isSafeUrl(profileImages.schoolLogo)
          ? el("img", {
              className: "w-4 h-4 object-contain shrink-0",
              attrs: {
                src: profileImages.schoolLogo,
                alt: "",
                width: "16",
                height: "16",
                loading: "lazy",
                decoding: "async",
              },
            })
          : createIcon("graduation-cap", "w-3.5 h-3.5"),
        el("span", { text: personalInfo.university }),
      ),
    );
  }

  if (personalInfo.className) {
    metaChips.push(
      el(
        "span",
        { className: "journal-badge bg-ivory" },
        createIcon("users", "w-3.5 h-3.5"),
        el("span", {
          text: `${aboutSection.classLabelPrefix || "Lớp"} ${personalInfo.className}`,
        }),
      ),
    );
  }

  if (personalInfo.studentId) {
    metaChips.push(
      el(
        "span",
        { className: "journal-badge bg-ivory" },
        createIcon("file-text", "w-3.5 h-3.5"),
        el("span", {
          text: `${aboutSection.studentIdLabelPrefix || "MSSV"}: ${personalInfo.studentId}`,
        }),
      ),
    );
  }

  if (personalInfo.major) {
    metaChips.push(
      el(
        "span",
        { className: "journal-badge" },
        createIcon("book-open", "w-3.5 h-3.5"),
        el("span", { text: personalInfo.major }),
      ),
    );
  }

  if (personalInfo.location) {
    metaChips.push(
      el(
        "span",
        { className: "journal-badge bg-ivory" },
        createIcon("map-pin", "w-3.5 h-3.5"),
        el("span", { text: personalInfo.location }),
      ),
    );
  }

  const bioParagraphs = (aboutSection.paragraphs || [])
    .filter((text) => typeof text === "string" && text.trim())
    .map((paragraph) =>
      el("p", {
        className: "text-[15px] md:text-base text-text leading-[1.75]",
        text: paragraph,
      }),
    );

  const interestsList = (aboutSection.interests || []).filter(
    (item) => typeof item === "string" && item.trim(),
  );

  const interestsCard =
    interestsList.length > 0
      ? el(
          "div",
          {
            className: "journal-card bg-ivory/75 p-6 space-y-3.5",
            dataset: { reveal: "" },
          },
          el(
            "div",
            { className: "flex items-center justify-between gap-3" },
            el("h3", {
              className: "font-display text-xl font-semibold text-burgundy",
              text: aboutSection.interestsTitle,
            }),
            createIcon("heart", "w-4 h-4 text-rose"),
          ),
          el(
            "ul",
            { className: "grid sm:grid-cols-2 gap-2.5 list-none m-0 p-0" },
            interestsList.map((interest) =>
              el(
                "li",
                {
                  className:
                    "flex items-start gap-2.5 text-sm text-text leading-relaxed",
                },
                el("span", {
                  className:
                    "mt-2 w-1.5 h-1.5 rounded-full bg-terracotta shrink-0",
                  attrs: { "aria-hidden": "true" },
                }),
                el("span", { text: interest }),
              ),
            ),
          ),
        )
      : null;

  const contentColumn = el(
    "div",
    { className: "editorial-split__content space-y-6" },
    heading,
    metaChips.length > 0
      ? el(
          "div",
          {
            className: "flex flex-wrap gap-2.5",
            dataset: { reveal: "" },
          },
          metaChips,
        )
      : null,
    el(
      "div",
      { className: "space-y-4", dataset: { reveal: "" } },
      bioParagraphs,
    ),
    interestsCard,
  );

  const secondaryPhoto = isSafeUrl(profileImages.secondaryImage)
    ? el(
        "figure",
        {
          className: "editorial-media-frame bg-ivory m-0",
          dataset: { reveal: "" },
        },
        el(
          "div",
          { className: "max-h-[420px] overflow-hidden flex items-center justify-center" },
          el("img", {
            className: "w-full h-auto max-h-[420px] object-cover object-center",
            attrs: {
              src: profileImages.secondaryImage,
              alt: profileImages.secondaryImageAlt || "",
              loading: "lazy",
              decoding: "async",
            },
          }),
        ),
        profileImages.secondaryImageCaption
          ? el("figcaption", {
              className:
                "px-5 py-3 text-xs md:text-sm text-muted bg-ivory border-t border-border",
              text: profileImages.secondaryImageCaption,
            })
          : null,
      )
    : null;

  const quoteCard = personalInfo.quote
    ? el(
        "blockquote",
        {
          className:
            "journal-card journal-card--blush p-6 md:p-7 m-0 relative overflow-hidden",
          dataset: { reveal: "" },
        },
        el(
          "div",
          { className: "flex items-start justify-between gap-4" },
          el(
            "div",
            { className: "space-y-2.5" },
            createIcon("quote", "w-5 h-5 text-terracotta"),
            el("p", {
              className:
                "font-display italic text-xl md:text-2xl text-burgundy leading-snug",
              text: `“${personalInfo.quote}”`,
            }),
            el("footer", {
              className: "text-xs uppercase tracking-[0.14em] text-muted pt-1",
              text: `— ${personalInfo.displayName || personalInfo.fullName}`,
            }),
          ),
          el(
            "div",
            {
              className: "shrink-0 opacity-85",
              attrs: { "aria-hidden": "true" },
            },
            createRibbonAccent("w-9 h-9"),
          ),
        ),
      )
    : null;

  const mediaColumn = el(
    "div",
    { className: "editorial-split__media flex flex-col gap-6 md:gap-7" },
    secondaryPhoto,
    quoteCard,
  );

  about.appendChild(
    el(
      "div",
      { className: "journal-container" },
      el(
        "div",
        { className: "editorial-split editorial-split--reversed" },
        contentColumn,
        mediaColumn,
      ),
    ),
  );
}
