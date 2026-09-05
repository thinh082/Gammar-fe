export const profileMenuItems = [
  { id: "personal-info", label: "Thông tin cá nhân", tone: "active" as const },
  { id: "notifications", label: "Thông báo" },
  { id: "courses", label: "Khóa học của tôi" },
  { id: "progress", label: "Sự tiến bộ của tôi", badge: "1" },
  { id: "achievements", label: "Thành tích", badge: "i" },
  { id: "billing", label: "Lịch sử thanh toán" },
  { id: "logout", label: "Đăng xuất" },
];

export const profilePreviewFallback = {
  fullName: "Ok Ok",
  email: "oko93780@gmail.com",
  birthday: null,
  phone: null,
  japaneseLevel: null,
  address: null,
  country: null,
};
