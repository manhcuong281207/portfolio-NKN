/**
 * Dữ liệu phần Academic Projects (#projects) — 6 bài tập thành phần.
 * Khi hoàn thành từng bài, cập nhật status thành "completed",
 * bổ sung image (import từ src/assets/...), imageAlt, detailUrl và evidence.
 */
export const projectsSection = {
  eyebrow: "Academic Projects",
  title: "Sáu bài tập học phần",
  subtitle:
    "Không gian lưu trữ sáu bài tập thành phần; nội dung chi tiết, minh chứng và liên kết sẽ được cập nhật ngay khi hoàn thiện.",
  progressBadge: "Tiến độ học phần",
  progressSuffix: "bài tập đã hoàn thiện & gắn minh chứng",
  progressDescription:
    "Cấu trúc dữ liệu tách riêng cho phép bổ sung ảnh, PDF, video hoặc trang chi tiết cho từng bài mà không cần sửa giao diện.",
  statusLabels: {
    completed: "Đã hoàn thành",
    comingSoon: "Coming Soon",
  },
  mediaPlaceholderPrefix: "Minh chứng",
  detailButtonLabel: "Xem bài tập chi tiết",
  pendingDetailNote: "Nội dung chi tiết sẽ được cập nhật sau.",
  mobileControls: {
    prevLabel: "Bài trước",
    nextLabel: "Next",
    prevAriaLabel: "Xem bài tập trước",
    nextAriaLabel: "Xem bài tập tiếp theo",
  },
};

export const projects = [
  {
    id: "assignment-01",
    number: "01",
    title: "Máy tính và các thiết bị ngoại vi",
    category: "Bài tập 1",
    description:
      "Tìm hiểu cấu trúc cơ bản của máy tính, các thiết bị ngoại vi và cách sử dụng hiệu quả trong học tập.",
    image: "",
    imageAlt: "Minh họa Bài tập 1 - Máy tính và các thiết bị ngoại vi",
    status: "coming-soon",
    detailUrl: "",
    evidence: [],
  },
  {
    id: "assignment-02",
    number: "02",
    title: "Khai thác dữ liệu và thông tin",
    category: "Bài tập 2",
    description:
      "Thực hành tìm kiếm, chọn lọc, đánh giá độ tin cậy và tổ chức thông tin phục vụ học tập.",
    image: "",
    imageAlt: "Minh họa Bài tập 2 - Khai thác dữ liệu và thông tin",
    status: "coming-soon",
    detailUrl: "",
    evidence: [],
  },
  {
    id: "assignment-03",
    number: "03",
    title: "Tổng quan về trí tuệ nhân tạo",
    category: "Bài tập 3",
    description:
      "Tìm hiểu khái niệm cốt lõi về trí tuệ nhân tạo, cơ hội ứng dụng và những lưu ý khi sử dụng trong học thuật.",
    image: "",
    imageAlt: "Minh họa Bài tập 3 - Tổng quan về trí tuệ nhân tạo",
    status: "coming-soon",
    detailUrl: "",
    evidence: [],
  },
  {
    id: "assignment-04",
    number: "04",
    title: "Giao tiếp và hợp tác trong môi trường số",
    category: "Bài tập 4",
    description:
      "Rèn luyện kỹ năng trao đổi, chia sẻ tài liệu và phối hợp làm việc nhóm hiệu quả trên nền tảng số.",
    image: "",
    imageAlt: "Minh họa Bài tập 4 - Giao tiếp và hợp tác trong môi trường số",
    status: "coming-soon",
    detailUrl: "",
    evidence: [],
  },
  {
    id: "assignment-05",
    number: "05",
    title: "Sáng tạo nội dung số",
    category: "Bài tập 5",
    description:
      "Thiết kế, biên tập và trình bày sản phẩm nội dung số rõ ràng, thẩm mỹ và phù hợp ngữ cảnh học tập.",
    image: "",
    imageAlt: "Minh họa Bài tập 5 - Sáng tạo nội dung số",
    status: "coming-soon",
    detailUrl: "",
    evidence: [],
  },
  {
    id: "assignment-06",
    number: "06",
    title: "An toàn và liêm chính học thuật trong môi trường số",
    category: "Bài tập 6",
    description:
      "Nhận diện rủi ro an toàn số, bảo vệ dữ liệu cá nhân và giữ gìn nguyên tắc liêm chính học thuật.",
    image: "",
    imageAlt:
      "Minh họa Bài tập 6 - An toàn và liêm chính học thuật trong môi trường số",
    status: "coming-soon",
    detailUrl: "",
    evidence: [],
  },
];
