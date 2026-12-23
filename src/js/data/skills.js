/**
 * Dữ liệu phần My Skills (#skills).
 * Có thể thêm ảnh minh họa bằng cách import ảnh rồi gắn vào skillsSection.image.
 */
export const skillsSection = {
  eyebrow: "Skills",
  title: "Kỹ năng học tập",
  subtitle:
    "Bốn nhóm kỹ năng nền tảng mình đang từng bước hoàn thiện trong môi trường đại học và quá trình thực hiện học phần.",
  badgeSuffix: "nhóm năng lực",
  noteTitle:
    "Chủ động tìm kiếm, tư duy có hệ thống và ứng dụng công nghệ một cách có trách nhiệm.",
  noteDescription:
    "Mỗi kỹ năng đều được tích lũy qua từng buổi thảo luận trên lớp, bài tập nhóm và quá trình tự nghiên cứu tài liệu.",
  image: "",
  imageAlt: "",
};

export const skillGroups = [
  {
    id: "academic",
    title: "Academic Skills",
    description:
      "Tìm kiếm, đọc hiểu văn bản quy phạm và chọn lọc tài liệu học thuật đáng tin cậy.",
    icon: "book-open",
    skills: [
      "Tra cứu văn bản pháp luật",
      "Đánh giá độ tin cậy nguồn tin",
      "Tóm tắt và trích dẫn chuẩn mực",
    ],
  },
  {
    id: "thinking",
    title: "Thinking Skills",
    description:
      "Quan sát đa chiều, phân tích cấu trúc lập luận và tiếp cận vấn đề mạch lạc.",
    icon: "brain",
    skills: [
      "Tư duy phản biện",
      "Phân tích tình huống pháp lý",
      "Sắp xếp luận điểm rõ ràng",
    ],
  },
  {
    id: "collaboration",
    title: "Collaboration",
    description:
      "Lắng nghe tôn trọng, chia sẻ trách nhiệm trong nhóm và cân bằng lịch học hợp lý.",
    icon: "users",
    skills: [
      "Giao tiếp tinh tế & lắng nghe",
      "Phối hợp làm việc nhóm",
      "Quản lý thời gian học tập",
    ],
  },
  {
    id: "digital",
    title: "Digital Skills",
    description:
      "Làm chủ công cụ văn phòng, khai thác AI đúng chuẩn mực và biên tập nội dung số.",
    icon: "laptop",
    skills: [
      "Soạn thảo & trình bày tài liệu",
      "Sử dụng AI hỗ trợ học tập an toàn",
      "Thiết kế & sáng tạo nội dung số",
    ],
  },
];
