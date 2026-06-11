"use client";

import { useMemo, useState } from "react";
import { Shell } from "@/components/Shell";

const assessmentQuestions = [
  { question: "こんにちは nghĩa là gì?", options: ["Xin chào", "Cảm ơn", "Tạm biệt", "Xin lỗi"], answer: 0 },
  { question: "Chọn cách đọc đúng của 私.", options: ["あなた", "わたし", "せんせい", "がくせい"], answer: 1 },
  { question: "Câu nào dùng để giới thiệu tên?", options: ["お元気ですか", "私はアンです", "いただきます", "すみません"], answer: 1 },
  { question: "Trợ từ nào thường đánh dấu chủ đề trong câu?", options: ["を", "に", "は", "で"], answer: 2 },
  { question: "昨日 nghĩa là gì?", options: ["Hôm nay", "Ngày mai", "Hôm qua", "Tuần sau"], answer: 2 },
];

export function AssessmentView({ onComplete }: { onComplete: () => void }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const completed = Object.keys(answers).length === assessmentQuestions.length;
  const score = useMemo(
    () => assessmentQuestions.reduce((total, item, index) => total + (answers[index] === item.answer ? 1 : 0), 0),
    [answers],
  );
  const progress = (Object.keys(answers).length / assessmentQuestions.length) * 100;

  return (
    <Shell>
      <div className="mx-auto max-w-4xl rounded-[1.5rem] border border-emerald-100 bg-white/95 shadow-xl shadow-emerald-950/10 sm:rounded-[2rem]">
        <div className="border-b border-emerald-100 bg-gradient-to-b from-emerald-50/90 to-white px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">
                Bài test đầu vào
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Đánh giá nhanh trình độ tiếng Nhật
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
                Chọn đáp án phù hợp để hệ thống xác định mức độ hiện tại và gợi ý lộ trình học phù hợp hơn.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[18rem] lg:grid-cols-1">
              <div className="rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Đã làm</p>
                <p className="mt-1 text-2xl font-black text-emerald-700">{Object.keys(answers).length}</p>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Tổng câu</p>
                <p className="mt-1 text-2xl font-black text-slate-950">{assessmentQuestions.length}</p>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Tiến độ</p>
                <p className="mt-1 text-2xl font-black text-emerald-700">{Math.round(progress)}%</p>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-lime-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          <div className="space-y-4">
          {assessmentQuestions.map((q, idx) => (
              <div key={q.question} className="rounded-[1.5rem] border border-slate-100 bg-gradient-to-b from-white to-slate-50 p-4 shadow-sm sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-sm font-black text-white shadow-lg shadow-emerald-600/20">
                    {idx + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="text-base font-bold leading-7 text-slate-900 sm:text-lg">{q.question}</p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-emerald-700">
                      Chọn 1 đáp án
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {q.options.map((op, opIndex) => {
                    const selected = answers[idx] === opIndex;
                    return (
                      <button
                        key={op}
                        type="button"
                        onClick={() => setAnswers((current) => ({ ...current, [idx]: opIndex }))}
                        className={`rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition sm:text-base ${
                          selected
                            ? "border-emerald-300 bg-emerald-50 text-emerald-950 shadow-sm ring-2 ring-emerald-100"
                            : "border-slate-200 bg-white text-slate-700 hover:border-emerald-200 hover:bg-emerald-50/60"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold ${
                              selected
                                ? "border-emerald-500 bg-emerald-600 text-white"
                                : "border-slate-300 bg-slate-50 text-slate-500"
                            }`}
                          >
                            {String.fromCharCode(65 + opIndex)}
                          </span>
                          <span className="leading-6">{op}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="sticky bottom-0 mt-6 rounded-[1.5rem] border border-emerald-100 bg-white/95 p-3 shadow-[0_-8px_24px_rgba(16,185,129,0.08)] backdrop-blur sm:p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-600">
                {completed
                  ? "Bạn đã hoàn thành toàn bộ câu hỏi, có thể xem kết quả."
                  : "Hoàn thành tất cả câu hỏi để xem kết quả bài test."}
              </p>
              <button
                type="button"
                disabled={!completed}
                onClick={onComplete}
                className="w-full rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-lime-500 px-5 py-3.5 font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-6"
              >
                Xem kết quả ({score}/{assessmentQuestions.length})
              </button>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
