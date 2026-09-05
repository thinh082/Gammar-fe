export type CourseTeacherPreset = {
  name: string;
  role: string;
  initials: string;
  tone: string;
  avatarKey?: "gv1" | "gv2" | "gv3" | "gv4" | "gv5";
};

export type CourseReviewPreset = {
  name: string;
  text: string;
  initials: string;
  tone: string;
  rating: number;
};

export type CourseSectionPreset = {
  id: string;
  title: string;
  lessonCodes: string[];
};

export type CourseChapterPreset = {
  id: string;
  title: string;
  description: string;
  accentLabel: string;
  tone: string;
  sections: CourseSectionPreset[];
};

export type CourseDetailPreset = {
  seriesName: string;
  headline: string;
  subtitle: string;
  summaryBullets: string[];
  reviewCountLabel: string;
  bonusLabel: string;
  teachers: CourseTeacherPreset[];
  goals: string[];
  reviews: CourseReviewPreset[];
  chapters: CourseChapterPreset[];
};

const defaultTeachers: CourseTeacherPreset[] = [
  { name: "Thầy Dũng Mori", role: "Giám đốc học thuật", initials: "DM", tone: "from-[#f8b66d] to-[#f97316]", avatarKey: "gv1" },
  { name: "Cô Phương Thanh", role: "Giảng viên ngữ pháp", initials: "PT", tone: "from-[#f9d976] to-[#f39f86]", avatarKey: "gv2" },
];

const defaultReviews: CourseReviewPreset[] = [
  {
    name: "Nguyễn Quang",
    text: "ありがとうございました。",
    initials: "NQ",
    tone: "from-[#d7c6ff] to-[#9b8cff]",
    rating: 5,
  },
  {
    name: "Trung Kiên",
    text: "Em muốn gửi đến lời cảm ơn vì nội dung được chia nhỏ rất dễ học và bám tiến độ mỗi ngày.",
    initials: "TK",
    tone: "from-[#5c677d] to-[#334155]",
    rating: 5,
  },
  {
    name: "Tài Shiga",
    text: "Khóa học rõ ràng, gọn và giúp mình duy trì thói quen học tốt hơn rất nhiều.",
    initials: "TS",
    tone: "from-[#86efac] to-[#22c55e]",
    rating: 5,
  },
];

const coursePresets: Record<string, CourseDetailPreset> = {
  "khoa-jlpt-n5": {
    seriesName: "Tiếng Nhật GUNGUN",
    headline: "Sơ Cấp N5",
    subtitle: "くんぐん上達! - Tiến bộ nhanh chóng cùng DUNGMORI!",
    summaryBullets: ["161 chữ Hán", "~ 900 từ vựng", "~ 130 ngữ pháp"],
    reviewCountLabel: "5999 đánh giá",
    bonusLabel: "Quà tặng Kho từ vựng N5",
    teachers: [
      { name: "Thầy Dũng Mori", role: "Giám đốc học thuật", initials: "DM", tone: "from-[#f8b66d] to-[#f97316]", avatarKey: "gv1" },
      { name: "Cô Phương Thanh", role: "Giảng viên ngữ pháp", initials: "PT", tone: "from-[#f9d976] to-[#f39f86]", avatarKey: "gv2" },
      { name: "Cô Phan Hà", role: "Giảng viên phát âm", initials: "PH", tone: "from-[#fde68a] to-[#fb7185]", avatarKey: "gv4" },
    ],
    goals: [
      "Nắm được toàn bộ kiến thức căn bản tiếng Nhật trong phạm vi cấp độ N5.",
      "Nghe, hiểu và sử dụng được tiếng Nhật ở mức độ sơ cấp.",
      "Hình thành phát âm chuẩn, đúng trọng âm và ngữ điệu.",
    ],
    reviews: defaultReviews,
    chapters: [
      {
        id: "intro",
        title: "Nhập môn sơ cấp",
        description: "Làm quen nền tảng và định hướng khóa học.",
        accentLabel: "Bắt đầu học",
        tone: "from-[#fffdf4] to-[#fff5db]",
        sections: [],
      },
      {
        id: "chapter-1",
        title: "Chương 1",
        description: "Từ vựng 1B và mẫu câu chào hỏi.",
        accentLabel: "Từ vựng 1B",
        tone: "from-[#dff8dc] to-[#b8edc0]",
        sections: [
          { id: "part-a", title: "Phần A: Xin chào, tôi là Mai.", lessonCodes: ["N5-L01", "N5-L02"] },
          { id: "part-b", title: "Phần B: Tôi không phải người Nhật.", lessonCodes: ["N5-L03"] },
        ],
      },
    ],
  },
  "khoa-jlpt-n4": {
    seriesName: "Tiếng Nhật GUNGUN",
    headline: "Sơ Cấp N4",
    subtitle: "Tăng tốc nền tảng N4 với lộ trình dễ theo dõi mỗi ngày.",
    summaryBullets: ["220 chữ Hán", "~ 1.400 từ vựng", "~ 160 ngữ pháp"],
    reviewCountLabel: "4280 đánh giá",
    bonusLabel: "Quà tặng Bộ flashcard N4",
    teachers: [
      { name: "Cô Phương Thanh", role: "Giảng viên ngữ pháp", initials: "PT", tone: "from-[#f9d976] to-[#f39f86]", avatarKey: "gv2" },
      { name: "Cô Phan Hà", role: "Giảng viên phát âm", initials: "PH", tone: "from-[#fde68a] to-[#fb7185]", avatarKey: "gv4" },
    ],
    goals: [
      "Củng cố nền tảng N4 theo lộ trình ngắn gọn, dễ bám sát.",
      "Đọc hiểu được các đoạn văn ngắn và hội thoại thường gặp.",
      "Tăng vốn từ và mẫu câu dùng trong sinh hoạt hằng ngày.",
    ],
    reviews: [
      {
        name: "Thu Phương",
        text: "Lộ trình N4 gọn nhưng đủ ý, phần ngữ pháp giải thích rất dễ hiểu.",
        initials: "TP",
        tone: "from-[#f9d976] to-[#f39f86]",
        rating: 5,
      },
      {
        name: "Bảo Anh",
        text: "Học xong em tự tin hơn nhiều khi đọc đoạn văn ngắn và làm mini test.",
        initials: "BA",
        tone: "from-[#fdba74] to-[#fb7185]",
        rating: 5,
      },
    ],
    chapters: [
      {
        id: "intro",
        title: "Nhập môn N4",
        description: "Ôn lại nền tảng và cách học trong khóa.",
        accentLabel: "Khởi động",
        tone: "from-[#fffdf4] to-[#fff5db]",
        sections: [],
      },
      {
        id: "chapter-1",
        title: "Chương 1",
        description: "Mở đầu với chủ điểm sinh hoạt hằng ngày.",
        accentLabel: "Kế hoạch cuối tuần",
        tone: "from-[#dff8dc] to-[#b8edc0]",
        sections: [
          { id: "part-a", title: "Phần A: Kế hoạch cuối tuần.", lessonCodes: ["N4-L01", "N4-L03"] },
          { id: "part-b", title: "Phần B: Mời và rủ bạn bè.", lessonCodes: ["N4-L02", "N4-L04"] },
        ],
      },
    ],
  },
  "khoa-jlpt-n3": {
    seriesName: "Tiếng Nhật GUNGUN",
    headline: "JLPT N3",
    subtitle: "Củng cố phản xạ và đọc hiểu để bứt lên trình độ N3.",
    summaryBullets: ["350 chữ Hán", "~ 2.200 từ vựng", "~ 220 ngữ pháp"],
    reviewCountLabel: "3120 đánh giá",
    bonusLabel: "Quà tặng Sổ tay ngữ pháp N3",
    teachers: [
      { name: "Thầy Hoàng Long", role: "Giảng viên luyện đề", initials: "HL", tone: "from-[#34d399] to-[#0f766e]", avatarKey: "gv3" },
      { name: "Cô Mai Hương", role: "Giảng viên đọc hiểu", initials: "MH", tone: "from-[#93c5fd] to-[#3b82f6]", avatarKey: "gv5" },
    ],
    goals: [
      "Mở rộng khả năng đọc hiểu và nghe hiểu ở trình độ trung cấp.",
      "Làm quen với đề thi N3 theo nhóm kỹ năng và dạng câu hỏi.",
      "Xây phản xạ xử lý thông tin và diễn đạt ở ngữ cảnh rộng hơn.",
    ],
    reviews: [
      {
        name: "Minh Đức",
        text: "Khóa N3 giúp em bớt ngợp vì nội dung được chia theo chương và phần rất hợp lý.",
        initials: "MĐ",
        tone: "from-[#34d399] to-[#0f766e]",
        rating: 5,
      },
      {
        name: "Hoài Nam",
        text: "Đọc hiểu và từ vựng lên nhanh nhờ cách hệ thống bài học theo chủ đề.",
        initials: "HN",
        tone: "from-[#60a5fa] to-[#2563eb]",
        rating: 5,
      },
    ],
    chapters: [
      {
        id: "intro",
        title: "Nhập môn N3",
        description: "Tổng quan chiến lược học và thi N3.",
        accentLabel: "Khởi động",
        tone: "from-[#fffdf4] to-[#fff5db]",
        sections: [],
      },
      {
        id: "chapter-1",
        title: "Chương 1",
        description: "Mở rộng vốn từ và đọc hiểu theo chủ đề.",
        accentLabel: "Chủ đề công việc",
        tone: "from-[#dff8dc] to-[#b8edc0]",
        sections: [
          { id: "part-a", title: "Phần A: Chủ đề công việc.", lessonCodes: ["N3-L01", "N3-L03"] },
          { id: "part-b", title: "Phần B: Đọc hiểu thực tế.", lessonCodes: ["N3-L02", "N3-L04"] },
        ],
      },
    ],
  },
  "khoa-jlpt-n2": {
    seriesName: "Tiếng Nhật GUNGUN",
    headline: "JLPT N2",
    subtitle: "Lộ trình luyện thi N2 theo dạng bài, bám sát mục tiêu đầu ra.",
    summaryBullets: ["550 chữ Hán", "~ 4.000 từ vựng", "~ 260 ngữ pháp"],
    reviewCountLabel: "2670 đánh giá",
    bonusLabel: "Quà tặng Bộ đề luyện N2",
    teachers: [
      { name: "Thầy Hoàng Long", role: "Giảng viên luyện đề", initials: "HL", tone: "from-[#34d399] to-[#0f766e]", avatarKey: "gv3" },
      { name: "Cô Mai Hương", role: "Giảng viên đọc hiểu", initials: "MH", tone: "from-[#93c5fd] to-[#3b82f6]", avatarKey: "gv5" },
    ],
    goals: [
      "Ôn luyện toàn diện từ vựng, ngữ pháp, đọc hiểu và nghe hiểu N2.",
      "Biết cách phân bổ thời gian và chiến lược xử lý đề N2.",
      "Tăng độ chính xác khi làm các dạng câu hỏi dài và khó.",
    ],
    reviews: [
      {
        name: "Lan Hương",
        text: "Phần luyện đề N2 khá sát thực tế, em đặc biệt thích các mẹo phân bổ thời gian.",
        initials: "LH",
        tone: "from-[#22c55e] to-[#0f766e]",
        rating: 5,
      },
      {
        name: "Văn Tùng",
        text: "Khóa học hỗ trợ tốt cho người đã có nền tảng nhưng cần bứt tốc để thi N2.",
        initials: "VT",
        tone: "from-[#38bdf8] to-[#2563eb]",
        rating: 5,
      },
    ],
    chapters: [
      {
        id: "intro",
        title: "Nhập môn N2",
        description: "Thiết lập lộ trình tăng tốc cho mục tiêu N2.",
        accentLabel: "Khởi động",
        tone: "from-[#fffdf4] to-[#fff5db]",
        sections: [],
      },
      {
        id: "chapter-1",
        title: "Chương 1",
        description: "Luyện đọc hiểu và mẫu ngữ pháp xuất hiện nhiều.",
        accentLabel: "Biểu đạt nơi công sở",
        tone: "from-[#dff8dc] to-[#b8edc0]",
        sections: [
          { id: "part-a", title: "Phần A: Biểu đạt trong công sở.", lessonCodes: ["N2-L01", "N2-L03"] },
          { id: "part-b", title: "Phần B: Luyện đọc đoạn dài.", lessonCodes: ["N2-L02", "N2-L04"] },
        ],
      },
    ],
  },
  "khoa-jlpt-n1": {
    seriesName: "Tiếng Nhật GUNGUN",
    headline: "JLPT N1",
    subtitle: "Tập trung từ vựng, đọc hiểu và chiến lược xử lý đề N1.",
    summaryBullets: ["800 chữ Hán", "~ 6.000 từ vựng", "~ 320 ngữ pháp"],
    reviewCountLabel: "1980 đánh giá",
    bonusLabel: "Quà tặng Bộ note chiến lược N1",
    teachers: [
      { name: "Thầy Dũng Mori", role: "Giám đốc học thuật", initials: "DM", tone: "from-[#f8b66d] to-[#f97316]", avatarKey: "gv1" },
      { name: "Thầy Hoàng Long", role: "Giảng viên luyện đề", initials: "HL", tone: "from-[#34d399] to-[#0f766e]", avatarKey: "gv3" },
    ],
    goals: [
      "Tiếp cận hệ thống từ vựng và cách diễn đạt chuyên sâu trình độ N1.",
      "Rèn kỹ năng đọc hiểu văn bản dài, học thuật và nhiều tầng ý.",
      "Hoàn thiện chiến lược làm đề để chinh phục mục tiêu N1.",
    ],
    reviews: [
      {
        name: "Anh Khoa",
        text: "Khóa N1 giải thích nhiều mẫu diễn đạt nâng cao và có định hướng xử lý đề rõ ràng.",
        initials: "AK",
        tone: "from-[#fb923c] to-[#f97316]",
        rating: 5,
      },
      {
        name: "Mai Chi",
        text: "Phần đọc hiểu dài rất hữu ích, em thấy tiến bộ rõ rệt sau khi học đều mỗi tuần.",
        initials: "MC",
        tone: "from-[#38bdf8] to-[#2563eb]",
        rating: 5,
      },
    ],
    chapters: [
      {
        id: "intro",
        title: "Nhập môn N1",
        description: "Tổng quan phương pháp học và chiến lược làm đề.",
        accentLabel: "Khởi động",
        tone: "from-[#fffdf4] to-[#fff5db]",
        sections: [],
      },
      {
        id: "chapter-1",
        title: "Chương 1",
        description: "Khởi động với từ vựng học thuật và đọc hiểu sâu.",
        accentLabel: "Từ vựng học thuật",
        tone: "from-[#dff8dc] to-[#b8edc0]",
        sections: [
          { id: "part-a", title: "Phần A: Từ vựng học thuật.", lessonCodes: ["N1-L01"] },
          { id: "part-b", title: "Phần B: Đọc hiểu văn bản nghị luận.", lessonCodes: ["N1-L02"] },
        ],
      },
    ],
  },
};

export function getCourseDetailPreset(slug: string, levelCode?: string | null): CourseDetailPreset {
  const normalizedSlug = slug.trim().toLowerCase();
  const preset = coursePresets[normalizedSlug];

  if (preset) {
    return preset;
  }

  const level = levelCode?.trim().toUpperCase() || "JLPT";

  return {
    seriesName: "Tiếng Nhật GUNGUN",
    headline: `Khóa ${level}`,
    subtitle: "Lộ trình học trực tuyến gọn gàng, dễ theo dõi và bám sát mục tiêu đầu ra.",
    summaryBullets: ["Lộ trình rõ ràng", "Video + bài đọc", "Quiz ôn tập"],
    reviewCountLabel: "1200 đánh giá",
    bonusLabel: `Quà tặng tài liệu ${level}`,
    teachers: defaultTeachers,
    goals: [
      `Nắm chắc kiến thức trọng tâm của trình độ ${level}.`,
      "Giữ nhịp học đều với lộ trình chia nhỏ theo bài.",
      "Tăng sự tự tin khi học và ôn luyện mỗi ngày.",
    ],
    reviews: defaultReviews,
    chapters: [
      {
        id: "chapter-default",
        title: "Chương mở đầu",
        description: "Khởi động với lộ trình học và nội dung trọng tâm.",
        accentLabel: "Bắt đầu học",
        tone: "from-[#dff8dc] to-[#b8edc0]",
        sections: [],
      },
    ],
  };
}
