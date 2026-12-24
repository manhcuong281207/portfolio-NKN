import { createIcon, el, isSafeUrl } from "./dom.js";

/**
 * Chuẩn hóa danh sách ảnh minh chứng của một bài tập.
 */
export function getProjectImages(project) {
  if (!project || typeof project !== "object") return [];

  const normalized = [];
  if (Array.isArray(project.images)) {
    for (const entry of project.images) {
      if (typeof entry === "string" && isSafeUrl(entry)) {
        normalized.push({
          src: entry,
          alt: project.imageAlt || project.title,
          caption: "",
        });
      } else if (entry && typeof entry === "object" && isSafeUrl(entry.src)) {
        normalized.push({
          src: entry.src,
          alt: entry.alt || project.imageAlt || project.title,
          caption: entry.caption || "",
        });
      }
    }
  }

  if (normalized.length === 0 && isSafeUrl(project.image)) {
    normalized.push({
      src: project.image,
      alt: project.imageAlt || project.title,
      caption: "",
    });
  }

  return normalized;
}

/**
 * Mở hộp xem ảnh toàn màn hình hỗ trợ phóng to / thu nhỏ và kéo xem tự do.
 */
function createImageLightbox({ project, images, readerLabels, onIndexSync }) {
  const existing = document.querySelector("#image-lightbox-dialog");
  if (existing) existing.remove();

  const total = images.length;
  const hasMultiple = total > 1;
  const MIN_SCALE = 1;
  const MAX_SCALE = 4;

  let activeIndex = 0;
  let scale = 1;
  let panX = 0;
  let panY = 0;
  let lastTriggerEl = null;

  const badgeEl = el("span", {
    className:
      "px-3 py-1 rounded-full bg-white/12 border border-white/20 text-xs font-semibold text-white whitespace-nowrap",
    text: project.category,
  });

  const counterEl = el("span", {
    className: "text-xs sm:text-sm font-medium text-white/85 tabular-nums whitespace-nowrap",
  });

  const zoomResetBtn = el("button", {
    className:
      "inline-flex items-center justify-center min-h-9 px-3 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white tabular-nums transition-colors cursor-pointer",
    attrs: {
      type: "button",
      "aria-label": readerLabels.zoomResetLabel || "Khôi phục kích thước 100%",
      title: readerLabels.zoomResetLabel || "Khôi phục kích thước 100%",
    },
    text: "100%",
  });

  const zoomOutBtn = el(
    "button",
    {
      className:
        "inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/12 hover:bg-white/22 disabled:opacity-40 disabled:cursor-not-allowed border border-white/20 text-white transition-colors cursor-pointer",
      attrs: {
        type: "button",
        "aria-label": readerLabels.zoomOutLabel || "Thu nhỏ",
      },
    },
    createIcon("zoom-out", "w-4 h-4"),
  );

  const zoomInBtn = el(
    "button",
    {
      className:
        "inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/12 hover:bg-white/22 disabled:opacity-40 disabled:cursor-not-allowed border border-white/20 text-white transition-colors cursor-pointer",
      attrs: {
        type: "button",
        "aria-label": readerLabels.zoomInLabel || "Phóng to",
      },
    },
    createIcon("zoom-in", "w-4 h-4"),
  );

  const closeBtn = el(
    "button",
    {
      className:
        "inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 hover:bg-rose/80 border border-white/25 text-white transition-colors cursor-pointer ml-1",
      attrs: {
        type: "button",
        "aria-label": readerLabels.closeZoomLabel || "Đóng xem ảnh",
      },
    },
    createIcon("x", "w-5 h-5"),
  );

  const lightboxImg = el("img", {
    className: "image-lightbox-img",
    attrs: {
      src: images[0].src,
      alt: images[0].alt,
      decoding: "async",
      draggable: "false",
    },
  });

  const captionEl = el("p", {
    className: "text-xs sm:text-sm text-white/90 font-medium m-0 truncate",
  });

  const hintEl = el("span", {
    className: "text-[11px] text-white/60 hidden sm:inline whitespace-nowrap",
    text: "Cuộn chuột, nháy đúp hoặc chụm 2 ngón để phóng to · Kéo để xem từng góc",
  });

  const clampPan = (nextX, nextY, nextScale) => {
    if (nextScale <= 1) return { x: 0, y: 0 };
    const baseW = lightboxImg.offsetWidth || stage.clientWidth * 0.8;
    const baseH = lightboxImg.offsetHeight || stage.clientHeight * 0.8;
    const maxOffsetX = Math.max(0, (baseW * nextScale - stage.clientWidth) / 2 + 48);
    const maxOffsetY = Math.max(0, (baseH * nextScale - stage.clientHeight) / 2 + 48);
    return {
      x: Math.max(-maxOffsetX, Math.min(maxOffsetX, nextX)),
      y: Math.max(-maxOffsetY, Math.min(maxOffsetY, nextY)),
    };
  };

  const applyTransform = ({ animate = false } = {}) => {
    lightboxImg.style.transition = animate ? "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)" : "none";
    lightboxImg.style.transform = `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    lightboxImg.style.cursor = scale > 1 ? "grab" : "zoom-in";

    zoomResetBtn.textContent = `${Math.round(scale * 100)}%`;
    zoomOutBtn.disabled = scale <= MIN_SCALE + 0.01;
    zoomInBtn.disabled = scale >= MAX_SCALE - 0.01;
  };

  const setZoom = (targetScale, { anchorX = null, anchorY = null, animate = false } = {}) => {
    const clampedScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, targetScale));
    if (clampedScale === MIN_SCALE) {
      scale = 1;
      panX = 0;
      panY = 0;
      applyTransform({ animate });
      return;
    }

    if (anchorX !== null && anchorY !== null) {
      const rect = stage.getBoundingClientRect();
      const offsetX = anchorX - (rect.left + rect.width / 2);
      const offsetY = anchorY - (rect.top + rect.height / 2);
      const factor = clampedScale / scale;
      panX = offsetX - (offsetX - panX) * factor;
      panY = offsetY - (offsetY - panY) * factor;
    }

    scale = clampedScale;
    const clamped = clampPan(panX, panY, scale);
    panX = clamped.x;
    panY = clamped.y;
    applyTransform({ animate });
  };

  const showSlide = (idx) => {
    activeIndex = ((idx % total) + total) % total;
    const item = images[activeIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    captionEl.textContent = item.caption || project.title;
    counterEl.textContent = hasMultiple ? `${activeIndex + 1} / ${total}` : "";
    setZoom(1, { animate: false });
    if (typeof onIndexSync === "function") {
      onIndexSync(activeIndex);
    }
  };

  const stageChildren = [lightboxImg];

  if (hasMultiple) {
    const lbPrevBtn = el(
      "button",
      {
        className:
          "absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/28 border border-white/25 text-white backdrop-blur-xs transition-colors cursor-pointer",
        attrs: {
          type: "button",
          "aria-label": readerLabels.prevImageLabel || "Ảnh trước",
        },
        on: {
          pointerdown: (e) => e.stopPropagation(),
          click: (e) => {
            e.stopPropagation();
            showSlide(activeIndex - 1);
          },
        },
      },
      createIcon("chevron-left", "w-5 h-5"),
    );

    const lbNextBtn = el(
      "button",
      {
        className:
          "absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/28 border border-white/25 text-white backdrop-blur-xs transition-colors cursor-pointer",
        attrs: {
          type: "button",
          "aria-label": readerLabels.nextImageLabel || "Ảnh tiếp theo",
        },
        on: {
          pointerdown: (e) => e.stopPropagation(),
          click: (e) => {
            e.stopPropagation();
            showSlide(activeIndex + 1);
          },
        },
      },
      createIcon("chevron-right", "w-5 h-5"),
    );

    stageChildren.push(lbPrevBtn, lbNextBtn);
  }

  const stage = el(
    "div",
    { className: "image-lightbox-stage" },
    ...stageChildren,
  );

  // Điều khiển zoom bằng chuột, kéo pan khi đã phóng to, chụm 2 ngón trên mobile & vuốt chuyển ảnh
  const activePointers = new Map();
  let dragState = null;
  let pinchState = null;
  let lastTapAt = 0;

  const getTwoPointerMetrics = () => {
    const pts = Array.from(activePointers.values());
    const dx = pts[1].x - pts[0].x;
    const dy = pts[1].y - pts[0].y;
    return {
      dist: Math.hypot(dx, dy) || 1,
      midX: (pts[0].x + pts[1].x) / 2,
      midY: (pts[0].y + pts[1].y) / 2,
    };
  };

  stage.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    try {
      stage.setPointerCapture(event.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }

    if (activePointers.size === 2) {
      dragState = null;
      const metrics = getTwoPointerMetrics();
      pinchState = {
        startDist: metrics.dist,
        startScale: scale,
        lastMidX: metrics.midX,
        lastMidY: metrics.midY,
      };
      return;
    }

    if (activePointers.size === 1) {
      dragState = {
        startX: event.clientX,
        startY: event.clientY,
        basePanX: panX,
        basePanY: panY,
        moved: false,
        targetIsImg: event.target === lightboxImg,
      };
      if (scale > 1) {
        lightboxImg.style.cursor = "grabbing";
      }
    }
  });

  stage.addEventListener("pointermove", (event) => {
    if (!activePointers.has(event.pointerId)) return;
    activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (activePointers.size === 2 && pinchState) {
      const metrics = getTwoPointerMetrics();
      const ratio = metrics.dist / pinchState.startDist;
      const nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, pinchState.startScale * ratio));

      panX += metrics.midX - pinchState.lastMidX;
      panY += metrics.midY - pinchState.lastMidY;
      pinchState.lastMidX = metrics.midX;
      pinchState.lastMidY = metrics.midY;

      setZoom(nextScale, { anchorX: metrics.midX, anchorY: metrics.midY, animate: false });
      return;
    }

    if (activePointers.size === 1 && dragState) {
      const dx = event.clientX - dragState.startX;
      const dy = event.clientY - dragState.startY;
      if (!dragState.moved && Math.hypot(dx, dy) > 5) {
        dragState.moved = true;
      }

      if (scale > 1 && dragState.moved) {
        const clamped = clampPan(dragState.basePanX + dx, dragState.basePanY + dy, scale);
        panX = clamped.x;
        panY = clamped.y;
        applyTransform({ animate: false });
      }
    }
  });

  const handlePointerEnd = (event) => {
    activePointers.delete(event.pointerId);
    try {
      if (stage.hasPointerCapture(event.pointerId)) {
        stage.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore release errors
    }

    if (activePointers.size < 2) {
      pinchState = null;
    }

    if (activePointers.size === 0 && dragState) {
      const { startX, moved, targetIsImg } = dragState;
      const dx = event.clientX - startX;
      dragState = null;
      applyTransform({ animate: false });

      if (!moved) {
        if (!targetIsImg && scale === 1) {
          closeLightbox();
          return;
        }

        const now = performance.now();
        if (targetIsImg && now - lastTapAt < 300) {
          lastTapAt = 0;
          setZoom(scale > 1.05 ? 1 : 2.2, {
            anchorX: event.clientX,
            anchorY: event.clientY,
            animate: true,
          });
        } else {
          lastTapAt = now;
        }
        return;
      }

      if (scale === 1 && hasMultiple && Math.abs(dx) > 50) {
        showSlide(dx < 0 ? activeIndex + 1 : activeIndex - 1);
      }
    }
  };

  stage.addEventListener("pointerup", handlePointerEnd);
  stage.addEventListener("pointercancel", handlePointerEnd);

  stage.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      const step = event.deltaY < 0 ? 1.18 : 1 / 1.18;
      setZoom(scale * step, {
        anchorX: event.clientX,
        anchorY: event.clientY,
        animate: false,
      });
    },
    { passive: false },
  );

  zoomInBtn.addEventListener("click", () => setZoom(scale + 0.5, { animate: true }));
  zoomOutBtn.addEventListener("click", () => setZoom(scale - 0.5, { animate: true }));
  zoomResetBtn.addEventListener("click", () => setZoom(1, { animate: true }));

  const dialog = el(
    "dialog",
    {
      className: "image-lightbox-dialog",
      attrs: {
        id: "image-lightbox-dialog",
        "aria-label": `${project.category} - ${project.title}`,
      },
    },
    el(
      "div",
      {
        className:
          "flex items-center justify-between gap-2 px-4 py-3 sm:px-6 bg-black/35 border-b border-white/10 shrink-0",
      },
      el(
        "div",
        { className: "flex items-center gap-2.5 min-w-0" },
        badgeEl,
        hasMultiple ? counterEl : null,
      ),
      el(
        "div",
        { className: "flex items-center gap-1.5 sm:gap-2 shrink-0" },
        zoomOutBtn,
        zoomResetBtn,
        zoomInBtn,
        closeBtn,
      ),
    ),
    stage,
    el(
      "div",
      {
        className:
          "flex items-center justify-between gap-4 px-4 py-3 sm:px-6 bg-black/35 border-t border-white/10 shrink-0",
      },
      captionEl,
      hintEl,
    ),
  );

  const closeLightbox = () => {
    if (dialog.open) {
      dialog.close();
    }
    if (lastTriggerEl && lastTriggerEl.isConnected) {
      lastTriggerEl.focus();
    }
  };

  closeBtn.addEventListener("click", closeLightbox);
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeLightbox();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      setZoom(scale + 0.5, { animate: true });
    } else if (event.key === "-") {
      event.preventDefault();
      setZoom(scale - 0.5, { animate: true });
    } else if (event.key === "0") {
      event.preventDefault();
      setZoom(1, { animate: true });
    } else if (hasMultiple && event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(activeIndex - 1);
    } else if (hasMultiple && event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeIndex + 1);
    }
  });

  document.body.appendChild(dialog);

  return {
    open(startIndex = 0, triggerEl = null) {
      lastTriggerEl = triggerEl;
      showSlide(startIndex);
      if (!dialog.open) {
        dialog.showModal();
      }
    },
  };
}

/**
 * Render khối trưng bày ảnh minh chứng bài tập.
 * Nếu có từ 2 ảnh trở lên sẽ hiển thị nút < > để chuyển ảnh, chấm chỉ mục và hỗ trợ vuốt/phím mũi tên.
 * Bấm vào ảnh sẽ mở chế độ xem phóng to và zoom tự do.
 */
export function renderProjectGallery(project, readerLabels = {}) {
  const images = getProjectImages(project);

  if (images.length === 0) {
    if (!readerLabels.pendingImageNote) return null;
    return el(
      "div",
      {
        className:
          "rounded-2xl border border-dashed border-dusty-rose bg-ivory/80 px-4 py-3.5 flex items-center gap-2.5 text-xs sm:text-sm text-muted",
      },
      createIcon("file-text", "w-4 h-4 text-rose shrink-0"),
      el("span", { text: readerLabels.pendingImageNote }),
    );
  }

  let currentIndex = 0;
  const total = images.length;
  const hasMultiple = total > 1;

  const imgEl = el("img", {
    className:
      "w-full h-full object-contain rounded-xl transition-opacity duration-200 select-none cursor-zoom-in",
    attrs: {
      src: images[0].src,
      alt: images[0].alt,
      decoding: "async",
      draggable: "false",
    },
  });

  const captionEl = el("p", {
    className: "text-xs sm:text-sm text-text font-medium m-0 min-w-0 truncate",
    text: images[0].caption || project.category,
  });

  const counterEl = el("span", {
    className: "text-xs font-semibold text-burgundy tabular-nums shrink-0",
    text: hasMultiple ? `1 / ${total}` : readerLabels.singleImageLabel || "Ảnh minh chứng",
  });

  const dots = hasMultiple
    ? images.map((item, idx) =>
        el("button", {
          className:
            idx === 0
              ? "h-2 w-6 rounded-full bg-burgundy transition-all duration-200 cursor-pointer"
              : "h-2 w-2 rounded-full bg-dusty-rose hover:bg-rose transition-all duration-200 cursor-pointer",
          attrs: {
            type: "button",
            "aria-label": `${project.category} - ${idx + 1}/${total}${item.caption ? `: ${item.caption}` : ""}`,
            "aria-pressed": idx === 0 ? "true" : "false",
          },
          on: {
            click: () => setImageIndex(idx),
          },
        }),
      )
    : [];

  const setImageIndex = (nextIdx) => {
    const wrapped = ((nextIdx % total) + total) % total;
    if (wrapped === currentIndex) return;
    currentIndex = wrapped;

    const item = images[currentIndex];
    imgEl.style.opacity = "0.35";
    window.requestAnimationFrame(() => {
      imgEl.src = item.src;
      imgEl.alt = item.alt;
      imgEl.style.opacity = "1";
    });

    captionEl.textContent = item.caption || project.category;
    if (hasMultiple) {
      counterEl.textContent = `${currentIndex + 1} / ${total}`;
      dots.forEach((dot, idx) => {
        const active = idx === currentIndex;
        dot.className = active
          ? "h-2 w-6 rounded-full bg-burgundy transition-all duration-200 cursor-pointer"
          : "h-2 w-2 rounded-full bg-dusty-rose hover:bg-rose transition-all duration-200 cursor-pointer";
        dot.setAttribute("aria-pressed", String(active));
      });
    }
  };

  const lightbox = createImageLightbox({
    project,
    images,
    readerLabels,
    onIndexSync: (syncedIndex) => setImageIndex(syncedIndex),
  });

  const zoomHintBtn = el(
    "button",
    {
      className:
        "absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 border border-dusty-rose/80 text-xs font-medium text-burgundy shadow-sm hover:bg-blush hover:border-burgundy transition-colors cursor-pointer",
      attrs: {
        type: "button",
        "aria-label": readerLabels.zoomOpenLabel || "Phóng to để xem chi tiết",
      },
      on: {
        click: (event) => {
          event.stopPropagation();
          lightbox.open(currentIndex, event.currentTarget);
        },
      },
    },
    createIcon("zoom-in", "w-3.5 h-3.5"),
    el("span", { text: readerLabels.zoomInLabel || "Phóng to" }),
  );

  const stageChildren = [imgEl, zoomHintBtn];

  if (hasMultiple) {
    const prevBtn = el(
      "button",
      {
        className:
          "absolute left-2.5 sm:left-3.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-dusty-rose text-burgundy shadow-md hover:bg-blush hover:border-burgundy transition-all duration-200 cursor-pointer",
        attrs: {
          type: "button",
          "aria-label": readerLabels.prevImageLabel || "Ảnh trước",
        },
        on: {
          click: (event) => {
            event.stopPropagation();
            setImageIndex(currentIndex - 1);
          },
        },
      },
      createIcon("chevron-left", "w-5 h-5"),
    );

    const nextBtn = el(
      "button",
      {
        className:
          "absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-dusty-rose text-burgundy shadow-md hover:bg-blush hover:border-burgundy transition-all duration-200 cursor-pointer",
        attrs: {
          type: "button",
          "aria-label": readerLabels.nextImageLabel || "Ảnh tiếp theo",
        },
        on: {
          click: (event) => {
            event.stopPropagation();
            setImageIndex(currentIndex + 1);
          },
        },
      },
      createIcon("chevron-right", "w-5 h-5"),
    );

    stageChildren.push(prevBtn, nextBtn);
  }

  let touchStartX = null;
  let touchStartY = null;
  let suppressGalleryClickUntil = 0;

  const stage = el(
    "div",
    {
      className:
        "relative aspect-[16/10] sm:aspect-[16/9] max-h-[500px] w-full bg-ivory/70 flex items-center justify-center p-2.5 sm:p-4",
      attrs: { tabindex: "0" },
      on: {
        click: (event) => {
          if (event.target.closest("button")) return;
          if (performance.now() < suppressGalleryClickUntil) return;
          lightbox.open(currentIndex, zoomHintBtn);
        },
        keydown: (event) => {
          if (event.key === "Enter" || event.key === " ") {
            if (event.target === stage) {
              event.preventDefault();
              lightbox.open(currentIndex, stage);
            }
          } else if (hasMultiple && event.key === "ArrowLeft") {
            event.preventDefault();
            setImageIndex(currentIndex - 1);
          } else if (hasMultiple && event.key === "ArrowRight") {
            event.preventDefault();
            setImageIndex(currentIndex + 1);
          }
        },
        touchstart: (event) => {
          const touch = event.touches?.[0];
          if (!touch) return;
          touchStartX = touch.clientX;
          touchStartY = touch.clientY;
        },
        touchend: (event) => {
          if (touchStartX === null || touchStartY === null) return;
          const touch = event.changedTouches?.[0];
          if (!touch) return;
          const dx = touch.clientX - touchStartX;
          const dy = touch.clientY - touchStartY;
          touchStartX = null;
          touchStartY = null;
          if (hasMultiple && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            suppressGalleryClickUntil = performance.now() + 220;
            setImageIndex(dx < 0 ? currentIndex + 1 : currentIndex - 1);
          }
        },
      },
    },
    ...stageChildren,
  );

  const metaFooter = el(
    "div",
    {
      className:
        "px-4 py-3 bg-blush/35 border-t border-border flex flex-wrap items-center justify-between gap-2.5",
    },
    captionEl,
    el(
      "div",
      { className: "flex items-center gap-2.5 shrink-0" },
      hasMultiple
        ? el("div", { className: "flex items-center gap-1.5" }, ...dots)
        : null,
      counterEl,
    ),
  );

  return el(
    "figure",
    {
      className:
        "m-0 rounded-2xl border border-border bg-white overflow-hidden shadow-xs",
    },
    stage,
    metaFooter,
  );
}

/**
 * Tạo đường dẫn tới trang chủ kèm anchor (tương thích base URL khi build GitHub Pages).
 */
export function getHomePageUrl(hash = "#home") {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${hash}`;
}

/**
 * Tạo đường dẫn tới trang chi tiết bài tập theo id.
 */
export function getProjectPageUrl(projectId) {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}project.html?id=${encodeURIComponent(projectId)}`;
}

/**
 * Tạo badge trạng thái hoàn thành / đang cập nhật cho bài tập.
 */
export function createStatusPill(isCompleted, statusLabels = {}) {
  return el(
    "span",
    {
      className: isCompleted
        ? "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blush border border-terracotta/60 text-burgundy text-xs font-medium whitespace-nowrap"
        : "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory border border-border text-muted text-xs font-medium whitespace-nowrap",
    },
    createIcon(isCompleted ? "check-circle" : "clock", "w-3.5 h-3.5"),
    el("span", {
      text: isCompleted
        ? statusLabels.completed || "Completed"
        : statusLabels.comingSoon || "Coming Soon",
    }),
  );
}

/**
 * Render một khối nội dung chi tiết bài tập (tiêu đề, đoạn văn, callout, danh sách, bảng).
 */
export function renderDetailBlock(block) {
  const sectionNode = el("section", { className: "space-y-4" });

  if (block.heading) {
    sectionNode.appendChild(
      el("h2", {
        className:
          "font-display text-xl sm:text-2xl font-semibold text-burgundy pt-2",
        text: block.heading,
      }),
    );
  }

  if (Array.isArray(block.paragraphs)) {
    for (const p of block.paragraphs) {
      if (typeof p === "string" && p.trim()) {
        sectionNode.appendChild(
          el("p", {
            className: "text-[15px] text-text leading-relaxed",
            text: p,
          }),
        );
      }
    }
  }

  if (block.callout) {
    const calloutLines = (block.callout.lines || []).filter(
      (line) => typeof line === "string" && line.trim(),
    );
    sectionNode.appendChild(
      el(
        "div",
        {
          className:
            "rounded-2xl border border-dusty-rose/80 bg-blush/55 p-4 sm:p-5 space-y-2.5",
        },
        block.callout.title
          ? el("p", {
              className: "text-sm font-semibold text-burgundy",
              text: block.callout.title,
            })
          : null,
        el(
          "div",
          { className: "space-y-1.5 text-sm text-text leading-relaxed" },
          calloutLines.map((line) => el("p", { className: "m-0", text: line })),
        ),
      ),
    );
  }

  const buildList = (items, ordered) => {
    const listEl = el(ordered ? "ol" : "ul", {
      className: ordered
        ? "space-y-2.5 pl-5 list-decimal text-[15px] text-text leading-relaxed"
        : "space-y-2.5 pl-5 list-disc text-[15px] text-text leading-relaxed",
    });

    for (const entry of items) {
      if (typeof entry === "string") {
        listEl.appendChild(el("li", { text: entry }));
      } else if (entry && typeof entry === "object") {
        listEl.appendChild(
          el(
            "li",
            {},
            entry.label
              ? el("strong", {
                  className: "font-semibold text-burgundy",
                  text: `${entry.label} `,
                })
              : null,
            el("span", { text: entry.text || "" }),
          ),
        );
      }
    }
    return listEl;
  };

  if (Array.isArray(block.orderedList) && block.orderedList.length > 0) {
    sectionNode.appendChild(buildList(block.orderedList, true));
  }

  if (Array.isArray(block.list) && block.list.length > 0) {
    sectionNode.appendChild(buildList(block.list, false));
  }

  if (block.table && Array.isArray(block.table.headers)) {
    const thead = el(
      "thead",
      {},
      el(
        "tr",
        {},
        block.table.headers.map((headerText) =>
          el("th", {
            attrs: { scope: "col" },
            text: headerText,
          }),
        ),
      ),
    );

    const tbody = el(
      "tbody",
      {},
      (block.table.rows || []).map((row) =>
        el(
          "tr",
          {},
          row.map((cell, cellIdx) =>
            cellIdx === 0
              ? el("td", {
                  className: "font-medium text-burgundy",
                  text: cell,
                })
              : el("td", { text: cell }),
          ),
        ),
      ),
    );

    sectionNode.appendChild(
      el(
        "div",
        {
          className:
            "overflow-x-auto rounded-2xl border border-border bg-white shadow-xs",
        },
        el("table", { className: "project-reader-table" }, thead, tbody),
      ),
    );
  }

  return sectionNode;
}
