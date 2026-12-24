const SVG_NS = "http://www.w3.org/2000/svg";

const ICON_PATHS = {
  "book-open": [
    "M12 7v14",
    "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
  ],
  brain: [
    "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
    "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",
    "M12 5v13",
  ],
  users: [
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    "M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    "M22 21v-2a4 4 0 0 0-3-3.87",
    "M16 3.13a4 4 0 0 1 0 7.75",
  ],
  laptop: [
    "M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16",
  ],
  "graduation-cap": [
    "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
    "M22 10v6",
    "M6 12.5V16a6 3 0 0 0 12 0v-3.5",
  ],
  sprout: [
    "M7 20h10",
    "M10 20c5.5-2.5.8-6.4 3-10",
    "M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z",
    "M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z",
  ],
  monitor: [
    "M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5Z",
    "M12 17v4",
    "M8 21h8",
  ],
  mail: [
    "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
    "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",
  ],
  "map-pin": [
    "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
    "M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  ],
  phone: [
    "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
  ],
  "arrow-up": ["m5 12 7-7 7 7", "M12 19V5"],
  "arrow-down": ["M12 5v14", "m19 12-7 7-7-7"],
  "arrow-left": ["m12 19-7-7 7-7", "M19 12H5"],
  "arrow-right": ["M5 12h14", "m12 5 7 7-7 7"],
  "chevron-left": ["m15 18-6-6 6-6"],
  "chevron-right": ["m9 18 6-6-6-6"],
  "zoom-in": [
    "M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z",
    "m21 21-4.3-4.3",
    "M11 8v6",
    "M8 11h6",
  ],
  "zoom-out": [
    "M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z",
    "m21 21-4.3-4.3",
    "M8 11h6",
  ],
  "external-link": [
    "M15 3h6v6",
    "M10 14 21 3",
    "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
  ],
  menu: ["M4 6h16", "M4 12h16", "M4 18h16"],
  x: ["M18 6 6 18", "m6 6 12 12"],
  sparkles: [
    "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
  ],
  heart: [
    "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
  ],
  facebook: [
    "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  ],
  linkedin: [
    "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
    "M2 9h4v12H2z",
    "M4 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  ],
  "file-text": [
    "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
    "M14 2v4a2 2 0 0 0 2 2h4",
    "M10 9H8",
    "M16 13H8",
    "M16 17H8",
  ],
  quote: [
    "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
    "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
  ],
  clock: [
    "M12 6v6l4 2",
    "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z",
  ],
  "check-circle": [
    "M22 11.08V12a10 10 0 1 1-5.93-9.14",
    "m9 11 3 3L22 4",
  ],
  home: [
    "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",
    "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  ],
};

/**
 * Tạo phần tử DOM an toàn với textContent/createElement (tránh innerHTML).
 */
export function el(tag, options = {}, ...children) {
  const node = document.createElement(tag);
  const { className, text, attrs, dataset, on } = options;

  if (className) {
    node.className = className;
  }

  if (text !== undefined && text !== null) {
    node.textContent = String(text);
  }

  if (attrs) {
    for (const [key, value] of Object.entries(attrs)) {
      if (value !== undefined && value !== null && value !== false) {
        node.setAttribute(key, value === true ? "" : String(value));
      }
    }
  }

  if (dataset) {
    for (const [key, value] of Object.entries(dataset)) {
      if (value !== undefined && value !== null) {
        node.dataset[key] = String(value);
      }
    }
  }

  if (on) {
    for (const [eventName, handler] of Object.entries(on)) {
      if (typeof handler === "function") {
        node.addEventListener(eventName, handler);
      }
    }
  }

  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    if (typeof child === "string" || typeof child === "number") {
      node.appendChild(document.createTextNode(String(child)));
    } else if (child instanceof Node) {
      node.appendChild(child);
    }
  }

  return node;
}

/**
 * Xóa toàn bộ nội dung con của phần tử DOM.
 */
export function clearElement(node) {
  if (!node) return;
  node.replaceChildren();
}

/**
 * Kiểm tra URL an toàn trước khi gắn vào href/src.
 */
export function isSafeUrl(url) {
  if (typeof url !== "string") return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (
    trimmed.startsWith("#") ||
    trimmed.startsWith("/") ||
    trimmed.startsWith("data:image/")
  ) {
    return true;
  }

  try {
    const parsed = new URL(trimmed, window.location.origin);
    return ["http:", "https:", "mailto:", "tel:"].includes(parsed.protocol);
  } catch {
    return false;
  }
}

/**
 * Tạo SVG icon nét mảnh đồng nhất theo Design System.
 */
export function createIcon(name, className = "w-5 h-5") {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.75");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  if (className) {
    svg.setAttribute("class", className);
  }

  const paths = ICON_PATHS[name] ?? ICON_PATHS.sparkles;
  for (const d of paths) {
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", d);
    svg.appendChild(path);
  }

  return svg;
}

/**
 * Tạo dải chuyển uốn cong + họa tiết điểm nhấn ở mép trên giữa các section.
 */
export function createSectionSeam({
  fromColor = "#FFF9F5",
  variant = 0,
  ornament = "sparkles",
} = {}) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 1440 52");
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("class", "section-seam__svg");
  svg.setAttribute("aria-hidden", "true");

  const fillD =
    variant % 2 === 0
      ? "M0,0 L1440,0 L1440,18 C1120,46 860,6 720,26 C580,46 320,10 0,30 Z"
      : "M0,0 L1440,0 L1440,30 C1120,10 860,46 720,26 C580,6 320,46 0,18 Z";

  const strokeD =
    variant % 2 === 0
      ? "M0,30 C320,10 580,46 720,26 C860,6 1120,46 1440,18"
      : "M0,18 C320,46 580,6 720,26 C860,46 1120,10 1440,30";

  const fillPath = document.createElementNS(SVG_NS, "path");
  fillPath.setAttribute("d", fillD);
  fillPath.setAttribute("fill", fromColor);

  const strokePath = document.createElementNS(SVG_NS, "path");
  strokePath.setAttribute("d", strokeD);
  strokePath.setAttribute("fill", "none");
  strokePath.setAttribute("stroke", "#E8B7C4");
  strokePath.setAttribute("stroke-width", "1.4");
  strokePath.setAttribute("stroke-opacity", "0.75");

  svg.append(fillPath, strokePath);

  return el(
    "div",
    {
      className: "section-seam",
      attrs: { "aria-hidden": "true" },
    },
    svg,
    el(
      "span",
      { className: "section-seam__ornament" },
      createIcon(ornament, "w-3.5 h-3.5"),
    ),
  );
}

/**
 * Tạo họa tiết nơ/ribbon trang trí tinh tế (không mang tính trẻ em, ẩn với screen reader).
 */
export function createRibbonAccent(className = "w-10 h-10") {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 48 48");
  svg.setAttribute("fill", "none");
  svg.setAttribute("aria-hidden", "true");
  if (className) {
    svg.setAttribute("class", className);
  }

  const paths = [
    {
      d: "M24 24c-5.5-7.5-14-10.5-17-6.5-2.8 3.8 1.8 10 17 6.5Z",
      fill: "#F6E5EA",
      stroke: "#BD765F",
    },
    {
      d: "M24 24c5.5-7.5 14-10.5 17-6.5 2.8 3.8-1.8 10-17 6.5Z",
      fill: "#F6E5EA",
      stroke: "#BD765F",
    },
    {
      d: "M22 25.5 14.5 38M26 25.5 33.5 38",
      fill: "none",
      stroke: "#BD765F",
    },
  ];

  for (const item of paths) {
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", item.d);
    path.setAttribute("fill", item.fill);
    path.setAttribute("stroke", item.stroke);
    path.setAttribute("stroke-width", "1.75");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(path);
  }

  const knot = document.createElementNS(SVG_NS, "circle");
  knot.setAttribute("cx", "24");
  knot.setAttribute("cy", "24");
  knot.setAttribute("r", "3.2");
  knot.setAttribute("fill", "#E8B7C4");
  knot.setAttribute("stroke", "#874B45");
  knot.setAttribute("stroke-width", "1.5");
  svg.appendChild(knot);

  return svg;
}

/**
 * Tạo tiêu đề section chuẩn Editorial gồm eyebrow, H2, mô tả ngắn và thanh nhấn.
 */
export function createSectionHeading({
  eyebrow,
  title,
  subtitle = "",
  headingId,
  align = "left",
}) {
  const isCentered = align === "center";
  const wrapper = el("div", {
    className: isCentered ? "max-w-2xl mx-auto text-center mb-10 md:mb-12" : "max-w-2xl mb-10 md:mb-12",
    dataset: { reveal: "" },
  });

  if (eyebrow) {
    wrapper.appendChild(
      el("p", {
        className: isCentered ? "section-eyebrow justify-center" : "section-eyebrow",
        text: eyebrow,
      }),
    );
  }

  wrapper.appendChild(
    el("h2", {
      className: "section-title",
      text: title,
      attrs: headingId ? { id: headingId } : undefined,
    }),
  );

  if (subtitle) {
    wrapper.appendChild(
      el("p", {
        className: "mt-3 text-[15px] md:text-base text-muted leading-relaxed",
        text: subtitle,
      }),
    );
  }

  wrapper.appendChild(
    el("div", {
      className: isCentered ? "section-divider mx-auto" : "section-divider",
      attrs: { "aria-hidden": "true" },
    }),
  );

  return wrapper;
}
