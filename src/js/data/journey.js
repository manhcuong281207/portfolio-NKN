import schoolBuildingImg from "../../assets/school/school-building.jpg";
import digitalLawImg from "../../assets/school/Luat-cong-nghe-so.jpg";
import personalGrowthImg from "../../assets/school/phat-trien-ban-than.jpg";

/**
 * Dữ liệu phần My Journey (#journey).
 * Mỗi mốc có ảnh riêng và lớp filter/veil nhẹ để hòa hợp tông màu Soft Pink Legal Journal.
 */
export const journeySection = {
  eyebrow: "Journey",
  title: "Hành trình phát triển",
  subtitle:
    "Những chặng đường nhỏ đánh dấu sự trưởng thành từ những ngày đầu bước vào giảng đường UL-VNU.",
  cardBadge: "Nhật ký từng chặng",
  cardDescription:
    "Đi chậm nhưng chắc: mỗi học kỳ là một cơ hội để mình làm quen với kiến thức mới, rèn tính kỷ luật và hiểu rõ hơn điều bản thân muốn theo đuổi.",
  activeStagePrefix: "Chặng đang xem",
  image: "",
  imageAlt: "",
};

export const journeyItems = [
  {
    id: "journey-01",
    period: "Khởi đầu tại UL-VNU · K70A2",
    title: "Làm quen với giảng đường và nhịp học ngành Luật",
    description:
      "Những tuần đầu tiên nhập học lớp K70A2 mang lại vừa hồi hộp vừa háo hức. Mình bắt đầu xây dựng thói quen đọc giáo trình trước giờ lên lớp và hệ thống lại kiến thức bằng sổ tay.",
    image: schoolBuildingImg,
    imageAlt: "Toàn cảnh khuôn viên Trường Đại học Luật – ĐHQGHN (UL-VNU)",
    backdropTint:
      "linear-gradient(125deg, rgb(255 249 245 / 0.44) 0%, rgb(246 229 234 / 0.48) 48%, rgb(255 249 245 / 0.68) 100%)",
    imageFilter: "saturate(0.84) sepia(0.14) contrast(0.98) brightness(1.02)",
    highlights: [
      "Làm quen với phương pháp đọc hiểu văn bản và thuật ngữ pháp lý",
      "Tìm thấy sự đồng điệu cùng các bạn trong tập thể lớp K70A2",
    ],
  },
  {
    id: "journey-02",
    period: "Học phần Công nghệ & Kỹ năng số",
    title: "Thực hành công cụ số và chuỗi bài tập thành phần",
    description:
      "Mình tiếp cận cách khai thác thông tin khoa học, ứng dụng trí tuệ nhân tạo có kiểm chứng và tự tay tổ chức dữ liệu cho trang portfolio học tập cá nhân.",
    image: digitalLawImg,
    imageAlt: "Cán cân công lý kết hợp biểu tượng công nghệ số",
    backdropTint:
      "linear-gradient(125deg, rgb(255 249 245 / 0.46) 0%, rgb(242 224 232 / 0.54) 52%, rgb(255 249 245 / 0.72) 100%)",
    imageFilter: "saturate(0.56) sepia(0.24) hue-rotate(-14deg) contrast(0.98) brightness(1.08)",
    highlights: [
      "Rèn kỹ năng tìm kiếm, đối chiếu nguồn tin và tôn trọng bản quyền",
      "Phối hợp làm việc nhóm trực tuyến và sáng tạo nội dung số chỉn chu",
    ],
  },
  {
    id: "journey-03",
    period: "Chặng đường phía trước",
    title: "Tiếp tục trau dồi tư duy pháp lý và bản lĩnh nghề nghiệp",
    description:
      "Hướng tới việc tham gia các buổi tọa đàm chuyên ngành, thực hành giải quyết tình huống và giữ vững thái độ học hỏi cầu thị trên suốt hành trình đại học.",
    image: personalGrowthImg,
    imageAlt: "Búa thẩm phán, sách luật và cán cân công lý trên nền nâu trầm",
    backdropTint:
      "linear-gradient(125deg, rgb(255 249 245 / 0.48) 0%, rgb(246 229 234 / 0.52) 50%, rgb(255 249 245 / 0.74) 100%)",
    imageFilter: "saturate(0.88) sepia(0.12) contrast(0.98) brightness(1.08)",
    highlights: [
      "Nâng cao kỹ năng viết lập luận và trình bày trước đám đông",
      "Duy trì thói quen chiêm nghiệm lại bài học sau mỗi học phần",
    ],
  },
];
