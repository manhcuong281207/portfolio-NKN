/**
 * Dữ liệu phần Contact (#contact).
 * Để trống ("") với email, phone hoặc url chưa muốn công khai — giao diện sẽ tự động ẩn.
 */
export const contactSection = {
  eyebrow: "Contact",
  title: "Kết nối & Liên hệ",
  subtitle:
    "Nếu bạn muốn trao đổi về học tập, bài tập nhóm hoặc chia sẻ thêm góc nhìn về ngành Luật, rất vui được kết nối cùng bạn.",
  labels: {
    email: "Email",
    phone: "Điện thoại",
    address: "Khu vực",
    social: "Mạng xã hội",
  },
  emailButtonLabel: "Gửi Email Cho Mình",
  emptyHint:
    "Địa chỉ email và liên kết mạng xã hội sẽ được bổ sung tại src/js/data/contact.js khi sẵn sàng.",
  image: "",
  imageAlt: "",
};

export const contactInfo = {
  email: "",
  phone: "",
  address: "Việt Nam",
  socialLinks: [
    { id: "facebook", label: "Facebook", url: "", icon: "facebook" },
    { id: "linkedin", label: "LinkedIn", url: "", icon: "linkedin" },
  ],
};
