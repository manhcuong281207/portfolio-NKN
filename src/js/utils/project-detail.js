import { createIcon, el } from "./dom.js";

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
