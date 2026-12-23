import avatarImg from "../../assets/me/me1.png";
import NKNImg1 from "../../assets/me/me-profile.jpeg";
import schoolLogo from "../../assets/school/Logo.svg";

/**
 * Dữ liệu phần Profile (gồm Hero & About Me).
 * Thay ảnh bằng cách đổi đường dẫn import phía trên.
 * Các trường đánh dấu [Mẫu] cần được cập nhật bằng nội dung thật của bạn.
 */
export const profileImages = {
  avatar: avatarImg,
  avatarAlt: "Ảnh chân dung của Nguyễn Khánh Ninh",
  secondaryImage: NKNImg1,
  secondaryImageAlt: "Khanh Ninh Xinh Gai So 1 The Gioi",
  secondaryImageCaption: "Khanh Ninh Xinh Gai So 1 The Gioi",
  schoolLogo,
};

export const personalInfo = {
  fullName: "Nguyễn Khánh Ninh",
  displayName: "Khánh Ninh",
  title: "A Law Student",
  major: "Ngành Luật",
  university: "Trường Đại học Luật – ĐHQGHN (VNU-UL)",
  schoolShortName: "VNU-UL",
  location: "Việt Nam",
  quote: "A gentle mind, a growing journey.",
};

export const heroSection = {
  greeting: "HELLO, NICE TO MEET YOU!",
  description:
    "[Mẫu] Chào mừng bạn đến với không gian cá nhân, nơi mình lưu giữ hành trình học Luật, những kỹ năng đang rèn luyện và sáu bài tập thành phần của học phần.",
  primaryCtaLabel: "Explore My Journey",
  primaryCtaHref: "#journey",
  secondaryCtaLabel: "About Me",
  secondaryCtaHref: "#about",
  scrollPromptLabel: "Cuộn xuống để khám phá",
  scrollPromptHref: "#about",
  avatarFallbackText: "Ảnh chân dung sẽ được cập nhật tại đây.",
};

export const aboutSection = {
  eyebrow: "About Me",
  title: "Đôi nét về bản thân",
  subtitle: "",
  paragraphs: [
    "[Mẫu] Mình là sinh viên ngành Luật với mong muốn xây dựng nền tảng tư duy pháp lý vững vàng đi cùng thái độ học tập cẩn trọng, tử tế và cởi mở.",
    "[Mẫu] Thay vì một bản lý lịch khô cứng, góc nhỏ này là nơi mình ghi lại quá trình tự học, làm việc nhóm, ứng dụng công cụ số và từng bước trưởng thành qua mỗi môn học.",
  ],
  interestsTitle: "A few things I love",
  interests: [
    "Đọc sách và ghi chú học tập",
    "Tìm hiểu kiến thức pháp lý & xã hội",
    "Sắp xếp nhật ký và sáng tạo nội dung",
  ],
};
