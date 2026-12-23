import contactPhoto from "../../assets/me/me-3.jpeg";

/**
 * Dữ liệu phần Contact (#contact).
 * Để trống ("") với email, phone hoặc url chưa muốn công khai — giao diện sẽ tự động ẩn.
 */
export const contactSection = {
  eyebrow: "Contact",
  title: "Kết nối & Liên hệ",
  subtitle:
    "Rất vui nếu có cơ hội trao đổi cùng bạn về bài tập học phần, phương pháp tự học hoặc những góc nhìn thú vị xoay quanh ngành Luật.",
  labels: {
    email: "Email",
    phone: "Điện thoại",
    address: "Khu vực",
    social: "Mạng xã hội",
  },
  emailButtonLabel: "Gửi Email Cho Mình",
  emptyHint: "Thông tin liên hệ trực tiếp sẽ được cập nhật khi sẵn sàng.",
  image: contactPhoto,
  imageAlt: "Ảnh cá nhân của Nguyễn Khánh Ninh",
};

export const contactInfo = {
  email: "khanhninh.k70a2@ul-vnu.edu.vn",
  phone: "",
  address: "Hà Nội, Việt Nam",
  socialLinks: [
    { id: "facebook", label: "Facebook", url: "", icon: "facebook" },
    { id: "linkedin", label: "LinkedIn", url: "", icon: "linkedin" },
  ],
};
