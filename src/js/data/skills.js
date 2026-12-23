/**
 * Dữ liệu phần My Skills (#skills).
 * Có thể thêm ảnh minh họa bằng cách import ảnh rồi gắn vào skillsSection.image.
 */
export const skillsSection = {
  eyebrow: "My Skills",
  title: "Kỹ năng học tập & số",
  subtitle:
    "Bốn nhóm kỹ năng cốt lõi đang được rèn luyện song song trong quá trình học Luật và thực hành học phần.",
  badgeSuffix: "nhóm năng lực",
  noteTitle:
    "Học tập chủ động, tư duy có dẫn chứng và ứng dụng công cụ số có trách nhiệm.",
  noteDescription:
    "Mỗi nhóm kỹ năng tập trung vào trải nghiệm thực tế và tiến bộ từng bước qua bài học.",
  image: "",
  imageAlt: "",
};

export const skillGroups = [
  {
    id: "academic",
    title: "Academic Skills",
    description:
      "Kỹ năng phục vụ việc tìm kiếm tài liệu, đọc hiểu và nghiên cứu học thuật.",
    icon: "book-open",
    skills: [
      "Tìm kiếm thông tin học thuật",
      "Đánh giá độ tin cậy của nguồn tin",
      "Tổng hợp và trích dẫn tài liệu",
    ],
  },
  {
    id: "thinking",
    title: "Thinking Skills",
    description:
      "Khả năng quan sát, phân tích lập luận và tiếp cận vấn đề có hệ thống.",
    icon: "brain",
    skills: [
      "Tư duy phản biện",
      "Phân tích tình huống và vấn đề",
      "Lập luận mạch lạc, có dẫn chứng",
    ],
  },
  {
    id: "collaboration",
    title: "Collaboration",
    description:
      "Kỹ năng trao đổi, phối hợp nhóm và sắp xếp thời gian học tập hiệu quả.",
    icon: "users",
    skills: [
      "Giao tiếp tôn trọng và lắng nghe",
      "Làm việc nhóm trực tiếp & trực tuyến",
      "Quản lý thời gian và tiến độ",
    ],
  },
  {
    id: "digital",
    title: "Digital Skills",
    description:
      "Kỹ năng sử dụng công cụ văn phòng, AI và sáng tạo nội dung trong môi trường số.",
    icon: "laptop",
    skills: [
      "Soạn thảo & trình bày văn bản",
      "Ứng dụng công cụ AI có trách nhiệm",
      "Sáng tạo nội dung số & thiết kế cơ bản",
    ],
  },
];
