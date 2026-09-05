"use client";

import { useEffect, useState } from "react";
import { Shell } from "@/shared/components/layout/Shell";
import { useAuth } from "@/lib/auth-context";
import { showToast } from "@/shared/lib/toast-events";
import {
  getAssessmentQuestions,
  submitAssessment,
  type AssessmentQuestion,
  type AssessmentResult,
} from "@/services/api/assessment";

export function AssessmentView({ onComplete }: { onComplete: () => void }) {
  const { auth } = useAuth();
  const [questions, setQuestions] = useState<AssessmentQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadQuestions() {
      try {
        setIsLoading(true);
        const data = await getAssessmentQuestions();
        if (!cancelled && data.length > 0) {
          setQuestions(data);
        }
      } catch (err) {
        if (!cancelled) {
          showToast("error", err instanceof Error ? err.message : "Không thể tải câu hỏi đánh giá.");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadQuestions();
    return () => {
      cancelled = true;
    };
  }, []);

  const totalQuestions = questions.length;
  const completed = totalQuestions > 0 && Object.keys(answers).length === totalQuestions;
  const progress = totalQuestions > 0 ? (Object.keys(answers).length / totalQuestions) * 100 : 0;

  const handleSubmit = async () => {
    if (!auth?.userId) {
      onComplete();
      return;
    }

    try {
      setIsSubmitting(true);
      const submissionAnswers = Object.entries(answers).map(([qIdStr, optionId]) => ({
        questionId: Number(qIdStr),
        selectedOptionId: optionId,
      }));

      const res = await submitAssessment(Number(auth.userId), submissionAnswers);
      setResult(res);
      showToast("success", `Hoàn thành đánh giá! Trình độ đề xuất: ${res.recommendedLevel}`);
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Lỗi khi nộp bài test đánh giá.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (result) {
    return (
      <Shell>
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-emerald-100 bg-white p-8 shadow-xl text-center">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl text-emerald-600">
            🎉
          </span>
          <h2 className="mt-4 text-3xl font-black text-slate-900">
            Kết quả Đánh giá Trình độ
          </h2>
          <p className="mt-2 text-slate-600">
            Bạn đã trả lời đúng <strong className="text-emerald-600 font-bold">{result.totalScore}/{result.maxScore}</strong> câu hỏi.
          </p>

          <div className="mt-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 p-6 text-white shadow-lg">
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-100">
              Trình độ đề xuất cho bạn
            </p>
            <p className="mt-2 text-5xl font-black">{result.recommendedLevel}</p>
            <p className="mt-2 text-xs text-emerald-100">
              Hệ thống đã cập nhật gợi ý lộ trình khóa học phù hợp với trình độ {result.recommendedLevel} vào tài khoản của bạn.
            </p>
          </div>

          <button
            type="button"
            onClick={onComplete}
            className="mt-8 w-full rounded-2xl bg-slate-900 py-3.5 font-bold text-white shadow-md hover:bg-slate-800 transition"
          >
            Quay lại trang chính
          </button>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="mx-auto max-w-4xl rounded-[1.5rem] border border-emerald-100 bg-white/95 shadow-xl shadow-emerald-950/10 sm:rounded-[2rem]">
        <div className="border-b border-emerald-100 bg-gradient-to-b from-emerald-50/90 to-white px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">
                Bài test đầu vào N5 - N1
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Đánh giá chính xác trình độ tiếng Nhật
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
                Chọn đáp án cho các câu hỏi bên dưới để hệ thống xác định mức độ N5 - N1 hiện tại của bạn.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[18rem] lg:grid-cols-1">
              <div className="rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Đã làm</p>
                <p className="mt-1 text-2xl font-black text-emerald-700">{Object.keys(answers).length}</p>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Tổng câu</p>
                <p className="mt-1 text-2xl font-black text-slate-950">{totalQuestions}</p>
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
          {isLoading ? (
            <div className="py-12 text-center text-slate-500 font-medium">
              Đang tải câu hỏi đánh giá trình độ từ hệ thống...
            </div>
          ) : (
            <div className="space-y-4">
              {questions.map((q, idx) => (
                <div key={q.id} className="rounded-[1.5rem] border border-slate-100 bg-gradient-to-b from-white to-slate-50 p-4 shadow-sm sm:p-5">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-sm font-black text-white shadow-lg shadow-emerald-600/20">
                      {idx + 1}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                          {q.level}
                        </span>
                      </div>
                      <p className="mt-1 text-base font-bold leading-7 text-slate-900 sm:text-lg">{q.questionText}</p>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {q.options.map((op, opIndex) => {
                      const selected = answers[q.id] === op.id;
                      return (
                        <button
                          key={op.id}
                          type="button"
                          onClick={() => setAnswers((current) => ({ ...current, [q.id]: op.id }))}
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
                            <span className="leading-6">{op.optionText}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="sticky bottom-0 mt-6 rounded-[1.5rem] border border-emerald-100 bg-white/95 p-3 shadow-[0_-8px_24px_rgba(16,185,129,0.08)] backdrop-blur sm:p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-600">
                {completed
                  ? "Bạn đã trả lời đầy đủ, có thể gửi nộp bài."
                  : "Hoàn thành tất cả câu hỏi để hệ thống đưa ra đánh giá chính xác."}
              </p>
              <button
                type="button"
                disabled={!completed || isSubmitting}
                onClick={handleSubmit}
                className="w-full rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-lime-500 px-5 py-3.5 font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-6"
              >
                {isSubmitting ? "Đang chấm điểm..." : "Nộp bài & Đánh giá kết quả"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
