import avatarImg from "../../assets/me/me1.png";
import courtImg from "../../assets/law/court1.jpg";
import schoolLogo from "../../assets/school/Logo.svg";

/**
 * Thông tin cá nhân của chủ website.
 * Các trường đánh dấu [Mẫu] cần được thay bằng thông tin thật của bạn.
 * Để trống ("") với các mục liên hệ/liên kết chưa sẵn sàng công khai; giao diện sẽ tự ẩn.
 */
export const personalInfo = {
  fullName: "Nguyễn Khánh Ninh",
  displayName: "Khánh Ninh",
  title: "A Law Student",
  major: "Ngành Luật",
  university: "Trường Đại học Luật – ĐHQGHN (VNU-UL)",
  schoolShortName: "VNU-UL",
  schoolLogo,
  avatar: avatarImg,
  avatarAlt: "Ảnh chân dung của Nguyễn Khánh Ninh",
  secondaryImage: courtImg,
  secondaryImageAlt: "Tòa nhà Tòa án Nhân dân Tối cao",
  secondaryImageCaption: "Không gian pháp đình — nguồn cảm hứng học tập ngành Luật",
  heroGreeting: "HELLO, NICE TO MEET YOU!",
  heroDescription:
    "[Mẫu] Chào mừng bạn đến với không gian cá nhân, nơi mình lưu giữ hành trình học Luật, những kỹ năng đang rèn luyện và sáu bài tập thành phần của học phần.",
  about: [
    "[Mẫu] Mình là sinh viên ngành Luật với mong muốn xây dựng nền tảng tư duy pháp lý vững vàng đi cùng thái độ học tập cẩn trọng, tử tế và cởi mở.",
    "[Mẫu] Thay vì một bản lý lịch khô cứng, góc nhỏ này là nơi mình ghi lại quá trình tự học, làm việc nhóm, ứng dụng công cụ số và từng bước trưởng thành qua mỗi môn học.",
  ],
  interests: [
    "Đọc sách và ghi chú học tập",
    "Tìm hiểu kiến thức pháp lý & xã hội",
    "Sắp xếp nhật ký và sáng tạo nội dung",
  ],
  quote: "A gentle mind, a growing journey.",
  contact: {
    email: "",
    phone: "",
    address: "Việt Nam",
  },
  socialLinks: [
    { id: "facebook", label: "Facebook", url: "", icon: "facebook" },
    { id: "linkedin", label: "LinkedIn", url: "", icon: "linkedin" },
  ],
};
