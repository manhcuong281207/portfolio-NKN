import { siteConfig } from "../data/site.js";
import { heroSection, personalInfo, profileImages } from "../data/personal.js";
import {
  clearElement,
  createIcon,
  createRibbonAccent,
  el,
  isSafeUrl,
} from "../utils/dom.js";

/**
 * Render section Hero (#home): bố cục 2 cột (nội dung trái, ảnh chân dung phải trên desktop).
 */
export function renderHero() {
  const hero = document.querySelector("#home");
  if (!hero) return;

  clearElement(hero);

  const schoolBadge =
    personalInfo.university && isSafeUrl(profileImages.schoolLogo)
      ? el(
          "div",
          {
            className:
              "inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white border border-border shadow-xs",
          },
          el("img", {
            className: "w-6 h-6 object-contain shrink-0",
            attrs: {
              src: profileImages.schoolLogo,
              alt: "",
              width: "24",
              height: "24",
              decoding: "async",
            },
          }),
          el("span", {
            className: "text-xs sm:text-sm font-medium text-text",
            text: personalInfo.university,
          }),
        )
      : personalInfo.university
        ? el("span", {
            className: "journal-badge",
            text: personalInfo.university,
          })
        : null;

  const contentColumn = el(
    "div",
    {
      className: "editorial-split__content space-y-6",
      dataset: { reveal: "" },
    },
    el(
      "p",
      { className: "section-eyebrow" },
      createIcon("sparkles", "w-3.5 h-3.5"),
      el("span", { text: heroSection.greeting }),
    ),
    el(
      "div",
      { className: "space-y-3" },
      el("h1", {
        className:
          "font-display text-[38px] sm:text-[50px] lg:text-[64px] font-semibold text-burgundy leading-[1.15] tracking-tight",
        text: personalInfo.fullName,
        attrs: { id: "hero-heading" },
      }),
      el(
        "div",
        { className: "flex flex-wrap items-center gap-3" },
        el("p", {
          className: "font-display italic text-xl md:text-2xl text-terracotta",
          text: personalInfo.title,
        }),
        el("span", {
          className: "hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-dusty-rose",
          attrs: { "aria-hidden": "true" },
        }),
        el("span", {
          className: "text-sm font-medium text-muted",
          text: siteConfig.siteName,
        }),
      ),
    ),
    schoolBadge,
    el("p", {
      className: "max-w-xl text-[15px] md:text-base text-text leading-[1.75]",
      text: heroSection.description,
    }),
    el(
      "div",
      { className: "pt-1 flex flex-wrap items-center gap-3.5" },
      heroSection.primaryCtaLabel && isSafeUrl(heroSection.primaryCtaHref)
        ? el(
            "a",
            {
              className: "btn-primary",
              attrs: { href: heroSection.primaryCtaHref },
            },
            el("span", { text: heroSection.primaryCtaLabel }),
            createIcon("arrow-right", "w-4 h-4"),
          )
        : null,
      heroSection.secondaryCtaLabel && isSafeUrl(heroSection.secondaryCtaHref)
        ? el("a", {
            className: "btn-secondary",
            text: heroSection.secondaryCtaLabel,
            attrs: { href: heroSection.secondaryCtaHref },
          })
        : null,
    ),
    heroSection.scrollPromptLabel && isSafeUrl(heroSection.scrollPromptHref)
      ? el(
          "div",
          { className: "pt-3" },
          el(
            "a",
            {
              className:
                "inline-flex items-center gap-2 min-h-11 text-xs font-medium uppercase tracking-[0.14em] text-muted hover:text-burgundy transition-colors no-underline",
              attrs: { href: heroSection.scrollPromptHref },
            },
            el("span", { text: heroSection.scrollPromptLabel }),
            el(
              "span",
              {
                className: "inline-flex float-gentle",
                attrs: { "aria-hidden": "true" },
              },
              createIcon("arrow-down", "w-4 h-4 text-terracotta"),
            ),
          ),
        )
      : null,
  );

  const portraitVisual = isSafeUrl(profileImages.avatar)
    ? el("img", {
        className: "w-full h-full object-cover object-center",
        attrs: {
          src: profileImages.avatar,
          alt: profileImages.avatarAlt || personalInfo.fullName,
          fetchpriority: "high",
          decoding: "async",
        },
      })
    : el(
        "div",
        {
          className:
            "w-full h-full flex flex-col items-center justify-center p-8 text-center gap-3",
        },
        createIcon("heart", "w-8 h-8 text-rose"),
        el("p", {
          className: "font-display italic text-xl text-burgundy",
          text: personalInfo.fullName,
        }),
        el("p", {
          className: "text-sm text-muted",
          text: heroSection.avatarFallbackText,
        }),
      );

  const mediaColumn = el(
    "div",
    {
      className: "editorial-split__media",
      dataset: { reveal: "" },
    },
    el(
      "div",
      { className: "relative max-w-[380px] sm:max-w-[420px] lg:max-w-[min(440px,46svh)] mx-auto lg:ml-auto" },
      el("div", {
        className:
          "hidden sm:block absolute -inset-3 translate-x-2 translate-y-3 rounded-[28px] bg-blush border border-dusty-rose/60",
        attrs: { "aria-hidden": "true" },
      }),
      el(
        "div",
        {
          className: "relative editorial-media-frame aspect-[4/5] bg-ivory",
        },
        portraitVisual,
        el(
          "div",
          {
            className:
              "absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-ivory/90 backdrop-blur-sm border border-border/80",
          },
          el("span", {
            className: "font-display italic text-sm text-burgundy truncate",
            text: siteConfig.tagline,
          }),
          el("span", {
            className:
              "shrink-0 text-[11px] font-medium uppercase tracking-[0.12em] text-terracotta",
            text: personalInfo.major,
          }),
        ),
      ),
      el(
        "div",
        {
          className:
            "absolute -top-4 -right-3 sm:-right-4 p-2 rounded-full bg-ivory border border-dusty-rose shadow-sm rotate-12 pointer-events-none",
          attrs: { "aria-hidden": "true" },
        },
        createRibbonAccent("w-8 h-8"),
      ),
    ),
  );

  hero.appendChild(
    el(
      "div",
      { className: "journal-container" },
      el(
        "div",
        { className: "editorial-split editorial-split--hero" },
        contentColumn,
        mediaColumn,
      ),
    ),
  );
}
