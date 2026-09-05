export const groups: {
  level: string;
  label: string;
  barClass: string;
  badgeClass: string;
  tagClass: string;
  tagTextClass: string;
  lessons: { id: string; title: string; type: string }[];
}[] = [
  {
    level: "N5",
    label: "Nhập môn tiếng Nhật",
    barClass: "bg-emerald-200",
    badgeClass: "bg-emerald-100 text-emerald-800",
    tagClass: "bg-emerald-50",
    tagTextClass: "text-emerald-700",
    lessons: [
      { id: "n5-1", title: "Bảng chữ cái Hiragana", type: "vocabulary" },
      { id: "n5-2", title: "Bảng chữ cái Katakana", type: "vocabulary" },
      { id: "n5-3", title: "Chào hỏi cơ bản", type: "dialogue" },
      { id: "n5-4", title: "Trợ từ は, が, を", type: "grammar" },
      { id: "n5-5", title: "Từ vựng chủ đề gia đình", type: "vocabulary" },
      { id: "n5-6", title: "Luyện hội thoại giới thiệu", type: "practice" },
    ],
  },
  {
    level: "N4",
    label: "Củng cố nền tảng",
    barClass: "bg-lime-200",
    badgeClass: "bg-lime-100 text-lime-800",
    tagClass: "bg-lime-50",
    tagTextClass: "text-lime-700",
    lessons: [
      { id: "n4-1", title: "Thể て và ứng dụng", type: "grammar" },
      { id: "n4-2", title: "Từ vựng chủ đề thời gian", type: "vocabulary" },
      { id: "n4-3", title: "Mẫu câu ～たい", type: "grammar" },
      { id: "n4-4", title: "Hội thoại mua sắm", type: "dialogue" },
      { id: "n4-5", title: "Từ vựng chủ đề trường học", type: "vocabulary" },
      { id: "n4-6", title: "Luyện hội thoại gọi món", type: "practice" },
    ],
  },
  {
    level: "N3",
    label: "Trung cấp ứng dụng",
    barClass: "bg-amber-200",
    badgeClass: "bg-amber-100 text-amber-800",
    tagClass: "bg-amber-50",
    tagTextClass: "text-amber-700",
    lessons: [
      { id: "n3-1", title: "Thể bị động られる", type: "grammar" },
      { id: "n3-2", title: "Từ vựng chủ đề công việc", type: "vocabulary" },
      { id: "n3-3", title: "Mẫu câu ～そうだ", type: "grammar" },
      { id: "n3-4", title: "Đọc hiểu đoạn văn ngắn", type: "practice" },
      { id: "n3-5", title: "Nghe hiểu hội thoại", type: "dialogue" },
      { id: "n3-6", title: "Luyện hội thoại hỏi đường", type: "practice" },
    ],
  },
  {
    level: "N2",
    label: "Nâng cao và luyện thi",
    barClass: "bg-rose-200",
    badgeClass: "bg-rose-100 text-rose-800",
    tagClass: "bg-rose-50",
    tagTextClass: "text-rose-700",
    lessons: [
      { id: "n2-1", title: "Cấu trúc câu phức", type: "grammar" },
      { id: "n2-2", title: "Đọc hiểu báo chí", type: "practice" },
      { id: "n2-3", title: "Kính ngữ 尊敬語・謙譲語", type: "grammar" },
      { id: "n2-4", title: "Từ vựng học thuật", type: "vocabulary" },
      { id: "n2-5", title: "Nghe hiểu tin tức", type: "dialogue" },
      { id: "n2-6", title: "Luyện hội thoại thuyết phục", type: "practice" },
    ],
  },
];

export const typeLabels: Record<string, string> = {
  vocabulary: "Từ vựng",
  grammar: "Ngữ pháp",
  dialogue: "Hội thoại",
  practice: "Thực hành",
};
