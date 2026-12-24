import { siteConfig } from "../data/site.js";
import { heroSection, personalInfo, profileImages } from "../data/personal.js";
import {
  clearElement,
  createIcon,
  createRibbonAccent,
  el,
  isSafeUrl,
} from "../utils/dom.js";
import { prefersReducedMotion } from "../utils/scroll.js";

/**
 * Tạo chồng thẻ ảnh có thể bấm hoặc kéo sang 2 bên để lật ảnh trên cùng xuống cuối.
 */
function createHeroPhotoDeck(gallery) {
  const validPhotos = gallery.filter((item) => isSafeUrl(item?.src));
  const total = validPhotos.length;

  if (total === 0) {
    return el(
      "div",
      {
        className:
          "relative editorial-media-frame aspect-[4/5] bg-ivory flex flex-col items-center justify-center p-8 text-center gap-3",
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
  }

  let topIndex = 0;
  let isAnimating = false;
  let dragState = null;

  const deckStage = el("div", {
    className: "hero-deck relative aspect-[4/5] w-full rounded-[24px]",
    attrs: {
      role: "button",
      tabindex: "0",
      "aria-label": `${heroSection.galleryAriaLabel || "Lật ảnh"} (1/${total})`,
    },
  });

  const cards = validPhotos.map((photo, idx) => {
    const imgAttrs = {
      src: photo.src,
      alt: photo.alt || personalInfo.fullName,
      draggable: "false",
      decoding: "async",
    };
    if (idx === 0) {
      imgAttrs.fetchpriority = "high";
    }

    const card = el(
      "div",
      {
        className: "hero-deck__card",
        attrs: { "data-rank": String(idx) },
      },
      el("img", { attrs: imgAttrs }),
      el(
        "div",
        {
          className:
            "absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 px-3.5 py-2 rounded-2xl bg-ivory/90 backdrop-blur-sm border border-border/80 pointer-events-none",
        },
        el("span", {
          className: "font-display italic text-xs sm:text-sm text-burgundy truncate",
          text: siteConfig.tagline,
        }),
        el("span", {
          className:
            "shrink-0 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.12em] text-terracotta",
          text: personalInfo.major,
        }),
      ),
    );

    return card;
  });

  cards.forEach((card) => deckStage.appendChild(card));

  const syncStackRanks = () => {
    cards.forEach((card, idx) => {
      const rank = (idx - topIndex + total) % total;
      card.setAttribute("data-rank", String(rank));
      card.setAttribute("aria-hidden", rank === 0 ? "false" : "true");
    });

    const displayNumber = topIndex + 1;
    deckStage.setAttribute(
      "aria-label",
      `${heroSection.galleryAriaLabel || "Lật ảnh"} (${displayNumber}/${total})`,
    );
  };

  syncStackRanks();

  const flipTopCard = (direction = 1) => {
    if (total <= 1 || isAnimating) return;

    if (prefersReducedMotion()) {
      topIndex = (topIndex + 1) % total;
      syncStackRanks();
      return;
    }

    isAnimating = true;
    const activeCard = cards[topIndex];
    const nextCard = cards[(topIndex + 1) % total];

    activeCard.classList.add("is-flipping-out");
    activeCard.style.transform = `translate3d(${direction * 112}%, -14px, 0) rotate(${direction * 14}deg) scale(0.93)`;
    activeCard.style.opacity = "0.72";

    // Kéo thẻ kế tiếp tiến lên vị trí đầu ngay khi thẻ trên rời đi
    if (nextCard) {
      nextCard.style.transform = "translate3d(0, 0, 0) rotate(0deg) scale(1)";
      nextCard.style.opacity = "1";
    }

    window.setTimeout(() => {
      activeCard.classList.remove("is-flipping-out");
      activeCard.style.transform = "";
      activeCard.style.opacity = "";
      if (nextCard) {
        nextCard.style.transform = "";
        nextCard.style.opacity = "";
      }

      topIndex = (topIndex + 1) % total;
      syncStackRanks();
      isAnimating = false;
    }, 220);
  };

  if (total > 1) {
    deckStage.addEventListener("pointerdown", (event) => {
      if (isAnimating) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;

      const activeCard = cards[topIndex];
      dragState = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        dx: 0,
        moved: false,
        card: activeCard,
      };

      activeCard.classList.add("is-dragging");
      try {
        deckStage.setPointerCapture(event.pointerId);
      } catch {
        // Ignore if pointer capture is unsupported
      }
    });

    deckStage.addEventListener("pointermove", (event) => {
      if (!dragState || event.pointerId !== dragState.pointerId) return;

      const dx = event.clientX - dragState.startX;
      const dy = event.clientY - dragState.startY;
      if (Math.hypot(dx, dy) > 6) {
        dragState.moved = true;
      }
      dragState.dx = dx;

      if (!prefersReducedMotion() && dragState.moved) {
        const rotate = Math.max(-16, Math.min(16, dx * 0.055));
        dragState.card.style.transform = `translate3d(${dx}px, ${dy * 0.16}px, 0) rotate(${rotate}deg)`;
      }
    });

    const finishPointer = (event, canceled = false) => {
      if (!dragState || event.pointerId !== dragState.pointerId) return;

      const { dx, moved, card } = dragState;
      dragState = null;
      card.classList.remove("is-dragging");

      try {
        if (deckStage.hasPointerCapture(event.pointerId)) {
          deckStage.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore release errors
      }

      if (canceled) {
        card.style.transform = "";
        return;
      }

      if (!moved) {
        card.style.transform = "";
        flipTopCard(1);
        return;
      }

      if (Math.abs(dx) >= 65) {
        flipTopCard(dx >= 0 ? 1 : -1);
      } else {
        card.style.transform = "";
      }
    };

    deckStage.addEventListener("pointerup", (event) => finishPointer(event, false));
    deckStage.addEventListener("pointercancel", (event) => finishPointer(event, true));

    deckStage.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === "ArrowRight") {
        event.preventDefault();
        flipTopCard(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        flipTopCard(-1);
      } else if (event.key === " ") {
        event.preventDefault();
      }
    });

    deckStage.addEventListener("keyup", (event) => {
      if (event.key === " ") {
        event.preventDefault();
        flipTopCard(1);
      }
    });
  }

  return el(
    "div",
    { className: "relative" },
    deckStage,
    el(
      "div",
      {
        className:
          "absolute -top-4 -right-3 sm:-right-4 z-40 p-2 rounded-full bg-ivory border border-dusty-rose shadow-sm rotate-12 pointer-events-none",
        attrs: { "aria-hidden": "true" },
      },
      createRibbonAccent("w-8 h-8"),
    ),
  );
}

/**
 * Tạo lớp nền chuyển động nhẹ và tương tác theo chuột cho Hero (#home).
 */
function createHeroBackdrop(heroSectionEl) {
  const auraTopLeft = el(
    "div",
    {
      className:
        "hero-aura-wrap -top-24 -left-24 w-[320px] h-[320px] sm:w-[440px] sm:h-[440px]",
    },
    el("div", { className: "hero-aura hero-aura--blush hero-aura--drift-a" }),
  );

  const auraRight = el(
    "div",
    {
      className:
        "hero-aura-wrap top-[8%] -right-24 w-[300px] h-[300px] sm:w-[460px] sm:h-[460px]",
    },
    el("div", { className: "hero-aura hero-aura--rose hero-aura--drift-b" }),
  );

  const auraBottom = el(
    "div",
    {
      className:
        "hero-aura-wrap -bottom-28 left-[28%] w-[260px] h-[260px] sm:w-[380px] sm:h-[380px]",
    },
    el("div", { className: "hero-aura hero-aura--terracotta hero-aura--drift-c" }),
  );

  const motifConfigs = [
    { kind: "bow", pos: "top-[9%] left-[4%]", size: "w-7 h-7", color: "opacity-75", depth: -16, delay: "0s", dur: "6.2s" },
    { kind: "sparkles", pos: "top-[22%] left-[12%] hidden md:block", size: "w-4 h-4", color: "text-rose/65", depth: 18, delay: "0.7s", dur: "5.4s" },
    { kind: "heart", pos: "top-[52%] left-[3%] hidden sm:block", size: "w-5 h-5", color: "text-dusty-rose/85", depth: -20, delay: "1.2s", dur: "6.8s" },
    { kind: "bow", pos: "bottom-[11%] left-[6%]", size: "w-6 h-6", color: "opacity-70", depth: 15, delay: "0.4s", dur: "7.1s" },

    { kind: "heart", pos: "top-[14%] left-[46%] hidden md:block", size: "w-5 h-5", color: "text-rose/55", depth: 22, delay: "0.9s", dur: "5.8s" },
    { kind: "sparkles", pos: "top-[38%] left-[49%] hidden md:block", size: "w-4 h-4", color: "text-terracotta/55", depth: -18, delay: "1.6s", dur: "6.4s" },
    { kind: "bow", pos: "bottom-[18%] left-[43%] hidden md:block", size: "w-7 h-7", color: "opacity-70", depth: 20, delay: "0.3s", dur: "7.4s" },
    { kind: "sparkles", pos: "bottom-[8%] left-[52%] hidden md:block", size: "w-3.5 h-3.5", color: "text-burgundy/40", depth: -14, delay: "1.1s", dur: "5.2s" },

    { kind: "sparkles", pos: "top-[10%] right-[5%]", size: "w-5 h-5", color: "text-terracotta/60", depth: -18, delay: "0.5s", dur: "6.0s" },
    { kind: "heart", pos: "top-[45%] right-[4%] hidden sm:block", size: "w-5 h-5", color: "text-rose/65", depth: 22, delay: "1.4s", dur: "6.6s" },
    { kind: "sparkles", pos: "bottom-[26%] right-[3%] hidden md:block", size: "w-3.5 h-3.5", color: "text-rose/60", depth: -15, delay: "0.8s", dur: "5.6s" },
    { kind: "heart", pos: "bottom-[9%] right-[6%]", size: "w-4 h-4", color: "text-dusty-rose/85", depth: 16, delay: "1.9s", dur: "6.9s" },
  ];

  const motifItems = motifConfigs.map((cfg) => {
    const iconNode =
      cfg.kind === "bow"
        ? createRibbonAccent(cfg.size)
        : createIcon(cfg.kind, cfg.size);

    const floatInner = el(
      "div",
      { className: `hero-motif-float ${cfg.color}` },
      iconNode,
    );
    floatInner.style.animationDelay = cfg.delay;
    floatInner.style.animationDuration = cfg.dur;

    const wrap = el(
      "div",
      { className: `hero-aura-wrap ${cfg.pos}` },
      floatInner,
    );

    return {
      node: wrap,
      depth: cfg.depth,
      x: 0,
      y: 0,
      scale: 1,
      rotate: 0,
      targetX: 0,
      targetY: 0,
      targetScale: 1,
      targetRotate: 0,
    };
  });

  const cursorGlow = el("div", {
    className: "hero-cursor-glow",
  });
  cursorGlow.style.opacity = "0";

  const backdrop = el(
    "div",
    {
      className: "hero-backdrop",
      attrs: { "aria-hidden": "true" },
    },
    auraTopLeft,
    auraRight,
    auraBottom,
    cursorGlow,
    ...motifItems.map((item) => item.node),
  );

  const supportsFineHover =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (prefersReducedMotion() || !supportsFineHover) {
    return backdrop;
  }

  const auraLayers = [
    { node: auraTopLeft, depth: 20 },
    { node: auraRight, depth: -26 },
    { node: auraBottom, depth: 16 },
  ];

  let rafId = 0;
  let glowX = 0;
  let glowY = 0;
  let targetGlowX = 0;
  let targetGlowY = 0;
  let glowOpacity = 0;
  let targetGlowOpacity = 0;
  let px = 0;
  let py = 0;
  let targetPx = 0;
  let targetPy = 0;
  let pointerClientX = null;
  let pointerClientY = null;
  let initialized = false;

  const initGlowOrigin = () => {
    const rect = heroSectionEl.getBoundingClientRect();
    glowX = targetGlowX = rect.width * 0.62;
    glowY = targetGlowY = rect.height * 0.45;
    glowOpacity = targetGlowOpacity = 0.45;
    cursorGlow.style.transform = `translate3d(${glowX.toFixed(1)}px, ${glowY.toFixed(1)}px, 0)`;
    cursorGlow.style.opacity = String(glowOpacity);
    initialized = true;
  };

  const updateMotifTargets = () => {
    const hoverRadius = 150;

    for (const item of motifItems) {
      const parallaxX = targetPx * item.depth;
      const parallaxY = targetPy * item.depth;

      if (pointerClientX === null || pointerClientY === null) {
        item.targetX = 0;
        item.targetY = 0;
        item.targetScale = 1;
        item.targetRotate = 0;
        continue;
      }

      const rect = item.node.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) continue;

      const centerX = rect.left + rect.width / 2 - item.x;
      const centerY = rect.top + rect.height / 2 - item.y;
      const dx = centerX - pointerClientX;
      const dy = centerY - pointerClientY;
      const dist = Math.hypot(dx, dy);

      if (dist < hoverRadius) {
        const strength = 1 - dist / hoverRadius;
        const nx = dist > 0.5 ? dx / dist : 0.7;
        const ny = dist > 0.5 ? dy / dist : -0.7;
        const push = strength * 28;
        item.targetX = parallaxX + nx * push;
        item.targetY = parallaxY + ny * push;
        item.targetScale = 1 + strength * 0.35;
        item.targetRotate = (nx >= 0 ? 1 : -1) * strength * 18;
      } else {
        item.targetX = parallaxX;
        item.targetY = parallaxY;
        item.targetScale = 1;
        item.targetRotate = 0;
      }
    }
  };

  const renderFrame = () => {
    glowX += (targetGlowX - glowX) * 0.09;
    glowY += (targetGlowY - glowY) * 0.09;
    glowOpacity += (targetGlowOpacity - glowOpacity) * 0.07;
    px += (targetPx - px) * 0.07;
    py += (targetPy - py) * 0.07;

    cursorGlow.style.transform = `translate3d(${glowX.toFixed(1)}px, ${glowY.toFixed(1)}px, 0)`;
    cursorGlow.style.opacity = glowOpacity.toFixed(3);

    for (const layer of auraLayers) {
      const tx = (px * layer.depth).toFixed(2);
      const ty = (py * layer.depth).toFixed(2);
      layer.node.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    }

    let motifsSettled = true;
    for (const item of motifItems) {
      item.x += (item.targetX - item.x) * 0.14;
      item.y += (item.targetY - item.y) * 0.14;
      item.scale += (item.targetScale - item.scale) * 0.14;
      item.rotate += (item.targetRotate - item.rotate) * 0.14;

      item.node.style.transform = `translate3d(${item.x.toFixed(2)}px, ${item.y.toFixed(2)}px, 0) rotate(${item.rotate.toFixed(2)}deg) scale(${item.scale.toFixed(3)})`;

      if (
        Math.abs(item.targetX - item.x) >= 0.08 ||
        Math.abs(item.targetY - item.y) >= 0.08 ||
        Math.abs(item.targetScale - item.scale) >= 0.004 ||
        Math.abs(item.targetRotate - item.rotate) >= 0.1
      ) {
        motifsSettled = false;
      }
    }

    const settled =
      motifsSettled &&
      Math.abs(targetGlowX - glowX) < 0.25 &&
      Math.abs(targetGlowY - glowY) < 0.25 &&
      Math.abs(targetGlowOpacity - glowOpacity) < 0.005 &&
      Math.abs(targetPx - px) < 0.003 &&
      Math.abs(targetPy - py) < 0.003;

    if (!settled) {
      rafId = window.requestAnimationFrame(renderFrame);
    } else {
      rafId = 0;
    }
  };

  const startLoop = () => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  };

  window.requestAnimationFrame(() => {
    if (heroSectionEl.isConnected) {
      initGlowOrigin();
    }
  });

  heroSectionEl.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return;
      if (!initialized) initGlowOrigin();

      const rect = heroSectionEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      pointerClientX = event.clientX;
      pointerClientY = event.clientY;
      targetGlowX = event.clientX - rect.left;
      targetGlowY = event.clientY - rect.top;
      targetGlowOpacity = 0.85;
      targetPx = (targetGlowX / rect.width - 0.5) * 2;
      targetPy = (targetGlowY / rect.height - 0.5) * 2;

      updateMotifTargets();
      startLoop();
    },
    { passive: true },
  );

  heroSectionEl.addEventListener(
    "pointerleave",
    () => {
      pointerClientX = null;
      pointerClientY = null;
      targetGlowOpacity = 0.4;
      targetPx = 0;
      targetPy = 0;
      updateMotifTargets();
      startLoop();
    },
    { passive: true },
  );

  return backdrop;
}

/**
 * Render section Hero (#home): bố cục 2 cột (nội dung trái, bộ thẻ ảnh lật bên phải trên desktop).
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

  const academicMeta = [];
  if (personalInfo.className) {
    academicMeta.push(
      el("span", {
        className: "journal-badge bg-white",
        text: `${heroSection.classLabelPrefix || "Lớp"} ${personalInfo.className}`,
      }),
    );
  }
  if (personalInfo.studentId) {
    academicMeta.push(
      el("span", {
        className: "journal-badge bg-white",
        text: `${heroSection.studentIdLabelPrefix || "MSSV"}: ${personalInfo.studentId}`,
      }),
    );
  }

  const academicRow =
    schoolBadge || academicMeta.length > 0
      ? el(
        "div",
        { className: "flex flex-wrap items-center gap-2.5" },
        schoolBadge,
        academicMeta,
      )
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
    academicRow,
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

  const gallery =
    Array.isArray(profileImages.heroGallery) && profileImages.heroGallery.length > 0
      ? profileImages.heroGallery
      : profileImages.avatar
        ? [{ id: "avatar", src: profileImages.avatar, alt: profileImages.avatarAlt }]
        : [];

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
          "relative max-w-[340px] sm:max-w-[390px] lg:max-w-[min(420px,44svh)] mx-auto lg:ml-auto pr-3 pb-3",
      },
      createHeroPhotoDeck(gallery),
    ),
  );

  hero.append(
    createHeroBackdrop(hero),
    el(
      "div",
      { className: "journal-container relative z-10" },
      el(
        "div",
        { className: "editorial-split editorial-split--hero" },
        contentColumn,
        mediaColumn,
      ),
    ),
  );
}
