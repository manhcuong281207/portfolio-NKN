import { siteConfig } from "../data/site.js";
import { personalInfo } from "../data/personal.js";
import { contactInfo, contactSection } from "../data/contact.js";
import {
  clearElement,
  createIcon,
  createRibbonAccent,
  createSectionHeading,
  el,
  isSafeUrl,
} from "../utils/dom.js";

/**
 * Render section Contact (#contact) theo bố cục so le:
 * - Desktop: Thiệp lời mời kèm ảnh cá nhân bên trái, thông tin liên hệ hợp lệ bên phải.
 * - Chỉ hiển thị các kênh có dữ liệu thực; không render link/email trống.
 */
export function renderContact() {
  const section = document.querySelector("#contact");
  if (!section) return;

  clearElement(section);

  const heading = createSectionHeading({
    eyebrow: contactSection.eyebrow,
    title: contactSection.title,
    subtitle: contactSection.subtitle,
    headingId: "contact-heading",
  });
  heading.classList.remove("mb-10", "md:mb-12");

  const labels = contactSection.labels || {};
  const email = contactInfo.email?.trim() || "";
  const phone = contactInfo.phone?.trim() || "";
  const address = contactInfo.address?.trim() || "";
  const validSocials = (contactInfo.socialLinks || []).filter((item) =>
    isSafeUrl(item.url),
  );

  const contactItems = [];

  if (email) {
    contactItems.push(
      el(
        "a",
        {
          className:
            "journal-card p-4 sm:p-5 flex items-center justify-between gap-4 no-underline",
          attrs: { href: `mailto:${email}` },
        },
        el(
          "div",
          { className: "flex items-center gap-3.5 min-w-0" },
          el(
            "span",
            {
              className:
                "inline-flex items-center justify-center w-10 h-10 rounded-full bg-blush text-burgundy shrink-0",
              attrs: { "aria-hidden": "true" },
            },
            createIcon("mail", "w-4 h-4"),
          ),
          el(
            "div",
            { className: "min-w-0" },
            el("p", {
              className: "text-xs uppercase tracking-wider text-muted",
              text: labels.email || "Email",
            }),
            el("p", {
              className: "text-sm sm:text-base font-medium text-burgundy truncate",
              text: email,
            }),
          ),
        ),
        createIcon("arrow-right", "w-4 h-4 text-terracotta shrink-0"),
      ),
    );
  }

  if (phone) {
    contactItems.push(
      el(
        "a",
        {
          className:
            "journal-card p-4 sm:p-5 flex items-center justify-between gap-4 no-underline",
          attrs: { href: `tel:${phone.replace(/\s+/g, "")}` },
        },
        el(
          "div",
          { className: "flex items-center gap-3.5" },
          el(
            "span",
            {
              className:
                "inline-flex items-center justify-center w-10 h-10 rounded-full bg-blush text-burgundy shrink-0",
              attrs: { "aria-hidden": "true" },
            },
            createIcon("phone", "w-4 h-4"),
          ),
          el(
            "div",
            {},
            el("p", {
              className: "text-xs uppercase tracking-wider text-muted",
              text: labels.phone || "Phone",
            }),
            el("p", {
              className: "text-sm sm:text-base font-medium text-burgundy",
              text: phone,
            }),
          ),
        ),
        createIcon("arrow-right", "w-4 h-4 text-terracotta shrink-0"),
      ),
    );
  }

  if (address) {
    contactItems.push(
      el(
        "div",
        { className: "journal-card bg-ivory/75 p-4 sm:p-5 flex items-center gap-3.5" },
        el(
          "span",
          {
            className:
              "inline-flex items-center justify-center w-10 h-10 rounded-full bg-blush text-burgundy shrink-0",
            attrs: { "aria-hidden": "true" },
          },
          createIcon("map-pin", "w-4 h-4"),
        ),
        el(
          "div",
          {},
          el("p", {
            className: "text-xs uppercase tracking-wider text-muted",
            text: labels.address || "Location",
          }),
          el("p", {
            className: "text-sm sm:text-base font-medium text-text",
            text: address,
          }),
        ),
      ),
    );
  }

  const socialBlock =
    validSocials.length > 0
      ? el(
        "div",
        { className: "pt-2 space-y-2.5" },
        el("p", {
          className: "text-xs uppercase tracking-[0.14em] text-muted",
          text: labels.social || "Social",
        }),
        el(
          "div",
          { className: "flex flex-wrap gap-3" },
          validSocials.map((link) =>
            el(
              "a",
              {
                className: "btn-secondary text-sm",
                attrs: {
                  href: link.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                },
              },
              createIcon(link.icon, "w-4 h-4"),
              el("span", { text: link.label }),
            ),
          ),
        ),
      )
      : null;

  const missingContactHint =
    !email && !phone && validSocials.length === 0 && contactSection.emptyHint
      ? el("p", {
        className: "text-xs sm:text-sm text-muted italic",
        text: contactSection.emptyHint,
      })
      : null;

  const contentColumn = el(
    "div",
    {
      className: "editorial-split__content space-y-5",
      dataset: { reveal: "" },
    },
    heading,
    contactItems.length > 0
      ? el("div", { className: "space-y-3" }, contactItems)
      : null,
    socialBlock,
    missingContactHint,
  );

  const portraitCard = isSafeUrl(contactSection.image)
    ? el(
        "div",
        { className: "relative w-44 sm:w-48 mx-auto" },
        el(
          "div",
          {
            className:
              "editorial-media-frame aspect-[4/5] rounded-[20px] border-2 border-white bg-ivory shadow-md",
          },
          el("img", {
            className: "w-full h-full object-cover object-center",
            attrs: {
              src: contactSection.image,
              alt: contactSection.imageAlt || personalInfo.fullName,
              loading: "lazy",
              decoding: "async",
            },
          }),
        ),
        el(
          "div",
          {
            className:
              "absolute -top-3 -right-3 p-1.5 rounded-full bg-ivory border border-dusty-rose shadow-xs rotate-12 pointer-events-none",
            attrs: { "aria-hidden": "true" },
          },
          createRibbonAccent("w-7 h-7"),
        ),
      )
    : el(
        "div",
        { className: "flex justify-center" },
        createRibbonAccent("w-11 h-11"),
      );

  const cardBadges = [
    personalInfo.major,
    personalInfo.schoolShortName,
    personalInfo.className ? `Lớp ${personalInfo.className}` : "",
  ]
    .filter(Boolean)
    .map((label) =>
      el("span", {
        className:
          "inline-flex items-center px-3 py-1 rounded-full bg-white/85 border border-dusty-rose/70 text-xs font-medium text-burgundy whitespace-nowrap",
        text: label,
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
      {
        className:
          "journal-card journal-card--blush p-7 sm:p-8 space-y-5 text-center",
      },
      portraitCard,
      el(
        "div",
        { className: "space-y-2" },
        el("p", {
          className:
            "font-display text-[22px] sm:text-[28px] font-semibold text-burgundy whitespace-nowrap",
          text: personalInfo.fullName,
        }),
        el("p", {
          className: "font-display italic text-base sm:text-lg text-terracotta",
          text: siteConfig.tagline,
        }),
      ),
      cardBadges.length > 0
        ? el(
            "div",
            { className: "flex flex-wrap items-center justify-center gap-2" },
            cardBadges,
          )
        : null,
      email
        ? el(
            "div",
            { className: "pt-1" },
            el(
              "a",
              {
                className: "btn-primary",
                attrs: { href: `mailto:${email}` },
              },
              createIcon("mail", "w-4 h-4"),
              el("span", { text: contactSection.emailButtonLabel }),
            ),
          )
        : null,
    ),
  );

  section.appendChild(
    el(
      "div",
      { className: "journal-container" },
      el(
        "div",
        {
          className: "editorial-split editorial-split--reversed",
        },
        contentColumn,
        mediaColumn,
      ),
    ),
  );
}
