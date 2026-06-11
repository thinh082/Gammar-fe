"use client";

import Link from "next/link";
import { use } from "react";

type LessonData = {
  title: string;
  level: string;
  type: string;
  sections: { title: string; content: string }[];
};

const lessonData: Record<string, LessonData> = {
  "n5-1": {
    title: "Bảng chữ cái Hiragana", level: "N5", type: "Từ vựng",
    sections: [
      { title: "Giới thiệu", content: "Hiragana là bảng chữ cái ngữ âm cơ bản nhất trong tiếng Nhật, gồm 46 chữ cái. Đây là nền tảng để đọc và viết tiếng Nhật." },
      { title: "5 nguyên âm cơ bản", content: "あ (a), い (i), う (u), え (e), お (o)" },
      { title: "Hàng K", content: "か (ka), き (ki), く (ku), け (ke), こ (ko)" },
      { title: "Hàng S", content: "さ (sa), し (shi), す (su), せ (se), そ (so)" },
      { title: "Hàng T", content: "た (ta), ち (chi), つ (tsu), て (te), と (to)" },
    ],
  },
  "n5-2": {
    title: "Bảng chữ cái Katakana", level: "N5", type: "Từ vựng",
    sections: [
      { title: "Giới thiệu", content: "Katakana được dùng để viết từ mượn nước ngoài, tên riêng và từ tượng thanh." },
      { title: "5 nguyên âm", content: "ア (a), イ (i), ウ (u), エ (e), オ (o)" },
      { title: "Hàng K", content: "カ (ka), キ (ki), ク (ku), ケ (ke), コ (ko)" },
    ],
  },
  "n5-3": {
    title: "Chào hỏi cơ bản", level: "N5", type: "Hội thoại",
    sections: [
      { title: "Mẫu câu chào hỏi", content: "おはようございます (Ohayou gozaimasu) - Chào buổi sáng\nこんにちは (Konnichiwa) - Xin chào\nこんばんは (Konbanwa) - Chào buổi tối" },
      { title: "Tạm biệt", content: "さようなら (Sayounara) - Tạm biệt\nまたあいましょう (Mata aimashou) - Hẹn gặp lại" },
      { title: "Cảm ơn và xin lỗi", content: "ありがとうございます (Arigatou gozaimasu) - Cảm ơn\nすみません (Sumimasen) - Xin lỗi" },
    ],
  },
};

export default function LessonDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const lesson = lessonData[id];

  if (!lesson) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-sm font-bold text-slate-900">Bài học không tìm thấy</p>
        <p className="mt-1 text-xs text-slate-500">Bài học này chưa có nội dung hoặc không tồn tại.</p>
        <Link
          href="/dashboard/lessons"
          className="mt-4 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
        >
          Quay lại danh sách
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <Link
          href="/dashboard/lessons"
          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
        >
          ← Quay lại bài học
        </Link>
        <div className="mt-3 flex items-center gap-2">
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">{lesson.level}</span>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-700">{lesson.type}</span>
        </div>
        <h1 className="mt-2 text-xl font-black tracking-tight text-slate-950">{lesson.title}</h1>
      </div>

      <div className="space-y-3">
        {lesson.sections.map((section, idx) => (
          <div key={idx} className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-[11px] font-bold text-emerald-700">
                {idx + 1}
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-slate-950">{section.title}</h2>
                <p className="mt-1 whitespace-pre-line text-xs leading-6 text-slate-600">{section.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-emerald-100 bg-gradient-to-b from-emerald-50 to-white p-5 shadow-sm">
        <h3 className="text-sm font-bold text-slate-950">Luyện tập với AI</h3>
        <p className="mt-1 text-xs leading-6 text-slate-600">
          Thực hành nội dung bài học này bằng cách hội thoại với AI để cải thiện phản xạ và phát âm.
        </p>
        <Link
          href="/dashboard/practice"
          className="mt-3 inline-block rounded-xl bg-gradient-to-r from-emerald-600 to-lime-500 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5"
        >
          Bắt đầu luyện nói
        </Link>
      </div>
    </div>
  );
}
