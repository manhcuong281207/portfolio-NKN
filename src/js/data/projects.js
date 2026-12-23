/**
 * Dữ liệu phần Academic Projects (#projects) — danh sách bài tập thành phần.
 * Khi hoàn thành từng bài, cập nhật status thành "completed",
 * bổ sung image (import từ src/assets/...), imageAlt, detailUrl và evidence.
 * Có thể thêm bài tập mới vào mảng projects; bộ đếm sẽ tự cập nhật.
 */
export const projectsSection = {
  eyebrow: "Projects",
  title: "Bài tập học phần",
  subtitle:
    "Tập hợp các bài tập thành phần của học phần — nơi ghi lại quá trình thực hành từ phần cứng cơ bản đến liêm chính học thuật trong môi trường số.",
  progressBadge: "Tiến độ học phần",
  progressSuffix: "bài tập đã hoàn thiện & gắn minh chứng",
  progressDescription:
    "Từng bài tập sẽ được cập nhật đầy đủ sản phẩm minh họa và liên kết chi tiết ngay khi hoàn tất.",
  statusLabels: {
    completed: "Đã hoàn thành",
    comingSoon: "Đang cập nhật",
  },
  mediaPlaceholderPrefix: "Minh chứng",
  detailButtonLabel: "Xem bài tập chi tiết",
  pendingDetailNote: "Nội dung chi tiết sẽ được cập nhật sau khi hoàn thành bài.",
  mobileControls: {
    prevLabel: "Bài trước",
    nextLabel: "Bài tiếp",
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
      "Tìm hiểu cấu trúc cơ bản của máy tính, vai trò các thiết bị ngoại vi và cách lựa chọn, bảo quản công cụ phục vụ việc học tập.",
    image: "",
    imageAlt: "Minh họa Bài tập 1 - Máy tính và các thiết bị ngoại vi",
    status: "coming-soon",
    detailUrl: "",
    evidence: ["Tổng quan phần cứng", "Ứng dụng học tập"],
  },
  {
    id: "assignment-02",
    number: "02",
    title: "Khai thác dữ liệu và thông tin",
    category: "Bài tập 2",
    description:
      "Thực hành tìm kiếm có từ khóa nâng cao, sàng lọc nguồn học thuật uy tín và tổ chức thư mục tài liệu khoa học.",
    image: "",
    imageAlt: "Minh họa Bài tập 2 - Khai thác dữ liệu và thông tin",
    status: "coming-soon",
    detailUrl: "",
    evidence: ["Kỹ năng tra cứu", "Đánh giá nguồn tin"],
  },
  {
    id: "assignment-03",
    number: "03",
    title: "Tổng quan về trí tuệ nhân tạo",
    category: "Bài tập 3",
    description:
      "Khám phá nguyên lý hoạt động của AI hiện đại, cách đặt câu lệnh hiệu quả và giới hạn cần lưu ý trong nghiên cứu Luật.",
    image: "",
    imageAlt: "Minh họa Bài tập 3 - Tổng quan về trí tuệ nhân tạo",
    status: "coming-soon",
    detailUrl: "",
    evidence: ["Kiến thức AI", "Thực hành Prompt"],
  },
  {
    id: "assignment-04",
    number: "04",
    title: "Giao tiếp và hợp tác trong môi trường số",
    category: "Bài tập 4",
    description:
      "Rèn luyện quy tắc ứng xử văn minh trên không gian mạng, chia sẻ tài liệu đồng bộ và điều phối tiến độ làm việc nhóm.",
    image: "",
    imageAlt: "Minh họa Bài tập 4 - Giao tiếp và hợp tác trong môi trường số",
    status: "coming-soon",
    detailUrl: "",
    evidence: ["Văn hóa giao tiếp số", "Làm việc nhóm"],
  },
  {
    id: "assignment-05",
    number: "05",
    title: "Sáng tạo nội dung số",
    category: "Bài tập 5",
    description:
      "Biên tập, thiết kế bố cục trực quan và truyền tải thông điệp học thuật rõ ràng qua ấn phẩm hoặc trang web cá nhân.",
    image: "",
    imageAlt: "Minh họa Bài tập 5 - Sáng tạo nội dung số",
    status: "coming-soon",
    detailUrl: "",
    evidence: ["Biên tập nội dung", "Thẩm mỹ trình bày"],
  },
  {
    id: "assignment-06",
    number: "06",
    title: "An toàn và liêm chính học thuật trong môi trường số",
    category: "Bài tập 6",
    description:
      "Bảo vệ dữ liệu cá nhân, nhận diện rủi ro trực tuyến và giữ gìn nguyên tắc trích dẫn trung thực, không đạo văn.",
    image: "",
    imageAlt:
      "Minh họa Bài tập 6 - An toàn và liêm chính học thuật trong môi trường số",
    status: "coming-soon",
    detailUrl: "",
    evidence: ["An toàn thông tin", "Liêm chính học thuật"],
  },
];
