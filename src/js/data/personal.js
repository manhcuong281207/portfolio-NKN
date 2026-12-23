import avatarImg from "../../assets/me/me1.png";
import courtImg from "../../assets/me/me-profile.jpeg";
import thirdPortraitImg from "../../assets/me/me-3.jpeg";
import schoolLogo from "../../assets/school/Logo.svg";

/**
 * Dữ liệu phần Profile (gồm Hero & About Me).
 * Thay ảnh bằng cách đổi đường dẫn import phía trên.
 */
export const profileImages = {
  avatar: avatarImg,
  avatarAlt: "Ảnh chân dung của Nguyễn Khánh Ninh",
  heroGallery: [
    {
      id: "hero-photo-1",
      src: avatarImg,
      alt: "Ảnh chân dung Nguyễn Khánh Ninh cùng hoa đỏ",
    },
    {
      id: "hero-photo-2",
      src: courtImg,
      alt: "Ảnh chân dung Nguyễn Khánh Ninh trong áo dài hồng pastel",
    },
    {
      id: "hero-photo-3",
      src: thirdPortraitImg,
      alt: "Ảnh chân dung Nguyễn Khánh Ninh trong áo dài trắng",
    },
  ],
  secondaryImage: courtImg,
  secondaryImageAlt: "Khoảnh khắc dịu dàng của Nguyễn Khánh Ninh",
  secondaryImageCaption: "Giữ một tâm thế nhẹ nhàng giữa những trang luật",
  schoolLogo,
};

export const personalInfo = {
  fullName: "Nguyễn Khánh Ninh",
  displayName: "Khánh Ninh",
  title: "A Law Student",
  major: "Ngành Luật",
  university: "Trường Đại học Luật – ĐHQGHN (UL-VNU)",
  schoolShortName: "UL-VNU",
  className: "K70A2",
  studentId: "25061407",
  location: "Hà Nội, Việt Nam",
  quote: "A gentle mind, a growing journey.",
};

export const heroSection = {
  greeting: "HELLO, NICE TO MEET YOU!",
  classLabelPrefix: "Lớp",
  studentIdLabelPrefix: "MSSV",
  description:
    "Chào bạn đã ghé thăm góc nhật ký học tập của mình. Đây là nơi mình lưu lại những bước đi đầu tiên tại UL-VNU, các kỹ năng đang rèn giũa cùng các bài tập thành phần trên hành trình sinh viên ngành Luật.",
  primaryCtaLabel: "Khám phá hành trình",
  primaryCtaHref: "#journey",
  secondaryCtaLabel: "Về mình",
  secondaryCtaHref: "#about",
  scrollPromptLabel: "Cuộn xuống để khám phá",
  scrollPromptHref: "#about",
  galleryAriaLabel: "Bộ sưu tập ảnh chân dung — bấm hoặc kéo để lật ảnh tiếp theo",
  avatarFallbackText: "Ảnh chân dung sẽ được cập nhật tại đây.",
};

export const aboutSection = {
  eyebrow: "About",
  title: "Đôi nét về bản thân",
  subtitle: "",
  classLabelPrefix: "Lớp",
  studentIdLabelPrefix: "MSSV",
  paragraphs: [
    "Mình là Nguyễn Khánh Ninh, sinh viên lớp K70A2 (MSSV: 25061407) tại Trường Đại học Luật – ĐHQGHN (UL-VNU). Với mình, học Luật không chỉ là ghi nhớ điều khoản mà là rèn luyện cách lắng nghe đa chiều, lập luận cẩn trọng và giữ sự tử tế trong từng góc nhìn.",
    "Thay vì một bản lý lịch khô khan, trang portfolio này giống như một cuốn sổ tay nhỏ — nơi mình ghi chép lại phương pháp tự học, những lần phối hợp cùng bạn bè và từng trải nghiệm ứng dụng công cụ số vào việc học tập mỗi ngày.",
  ],
  interestsTitle: "A few things I love",
  interests: [
    "Đọc sách văn học & ghi chú pháp lý",
    "Tìm hiểu các câu chuyện xã hội và án lệ",
    "Trang trí sổ tay, lưu giữ những điều nhỏ xinh",
    "Thưởng trà chiều và nghe nhạc nhẹ khi ôn bài",
  ],
};
