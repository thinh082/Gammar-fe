"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  evaluateMockExam,
  getMockExamRoomData,
  type ExamLevelCode,
  type ExamSection,
  type ExamSectionId,
  type MockExamEvaluation,
} from "@/features/mock-exam/constants/mock-exam-room";
import { showToast } from "@/shared/lib/toast-events";
import { useAuth } from "@/lib/auth-context";
import { getMockExams, getMockExamDetail, submitMockExam } from "@/services/api/mock-exams";

type AnswerMap = Record<number, number>;

const validLevels: ExamLevelCode[] = ["N5", "N4", "N3", "N2", "N1"];

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <circle cx="12" cy="12" r="8.25" />
      <path d="M12 7.75v4.75l2.75 1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 3.5v2.25M7 3.5h10" strokeLinecap="round" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[52px] w-[52px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M6 4.75h9.5a2.5 2.5 0 0 1 2.5 2.5v11H9.5A3.5 3.5 0 0 0 6 21.75V4.75Z" />
      <path d="M6 5.5v14.25" strokeLinecap="round" />
      <path d="M9.5 8h6M9.5 11.5h6" strokeLinecap="round" />
      <rect x="8.4" y="6.1" width="7.5" height="2.1" rx="0.8" fill="#92d45d" stroke="none" />
    </svg>
  );
}

function SearchDocIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[52px] w-[52px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4.75 5.5h8.5M4.75 9.5h7M4.75 13.5h5.5" strokeLinecap="round" />
      <circle cx="15.5" cy="14.5" r="3.75" />
      <path d="m18.25 17.25 2.5 2.5" strokeLinecap="round" />
      <path d="M8.25 18.5H4.75" strokeLinecap="round" />
    </svg>
  );
}

function HeadphoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[52px] w-[52px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 13.25a7 7 0 1 1 14 0" />
      <rect x="4.25" y="12.5" width="3.75" height="6.5" rx="1.75" />
      <rect x="16" y="12.5" width="3.75" height="6.5" rx="1.75" />
      <path d="M8 18.25a4.5 4.5 0 0 0 8 0" strokeLinecap="round" />
    </svg>
  );
}

function MedalIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <path d="M8 3.75h3l1 3.5L13 3.75h3l-1.9 6.15a5 5 0 1 1-4.2 0L8 3.75Z" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="15.5" r="2.75" />
    </svg>
  );
}

function CheckIcon() {
  return <span className="inline-flex h-4 w-4 rounded-full bg-[#8bd451]" />;
}

function getSectionIcon(sectionId: ExamSectionId) {
  if (sectionId === "kanji-vocab") {
    return <BookIcon />;
  }

  if (sectionId === "grammar-reading") {
    return <SearchDocIcon />;
  }

  return <HeadphoneIcon />;
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function formatRemaining(seconds: number) {
  const safeSeconds = Math.max(0, seconds);
  const minutes = Math.floor(safeSeconds / 60);
  const remainSeconds = safeSeconds % 60;
  return `${pad(minutes)}:${pad(remainSeconds)}`;
}

function resolveLevel(levelValue: string | null): ExamLevelCode {
  return validLevels.includes(levelValue as ExamLevelCode) ? (levelValue as ExamLevelCode) : "N5";
}

function countSectionAnswers(section: ExamSection, answers: AnswerMap) {
  return section.questionGroups.flat().filter((questionId) => answers[questionId] != null).length;
}

function ResultModal({
  open,
  onClose,
  result,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  result: MockExamEvaluation | null;
  footer: ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose, open]);

  if (!open || !result) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/50 px-4 py-6 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (!panelRef.current?.contains(event.target as Node)) {
          onClose();
        }
      }}
    >
      <div
        ref={panelRef}
        className="flex max-h-[calc(100vh-3rem)] w-full max-w-[720px] flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_26px_64px_rgba(15,23,42,0.26)]"
      >
        <div className="bg-[linear-gradient(135deg,#9add63_0%,#d7f4aa_100%)] px-5 py-5 sm:px-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[12px] font-black uppercase tracking-[0.16em] text-[#305120]">Kết quả bài thi thử</p>
              <h2 className="mt-2 text-[24px] font-black tracking-[-0.04em] text-[#0b2511] sm:text-[30px]">
                Hoàn thành bài thi
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-slate-600 transition hover:bg-white hover:text-slate-900"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[22px] bg-[#f7fbef] px-5 py-5">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#6f7b74]">Điểm quy đổi</p>
              <p className="mt-2 text-[28px] font-black text-[#15351c]">{result.scaledScore}/180</p>
              <p className="mt-2 text-[13px] text-[#4f5f59]">{result.correctCount}/{result.totalQuestions} câu đúng</p>
            </div>

            <div className="rounded-[22px] bg-[#fff8e7] px-5 py-5">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#6f7b74]">Tỉ lệ đúng</p>
              <p className="mt-2 text-[28px] font-black text-[#3e2c0a]">{result.percentageScore}%</p>
              <p className="mt-2 text-[13px] text-[#66563c]">Đã làm {result.answeredCount}/{result.totalQuestions} câu</p>
            </div>
          </div>

          <div className="mt-6 rounded-[24px] border border-[#edf1e8] bg-[#fcfdfb] px-5 py-5">
            <p className="text-[13px] font-black uppercase tracking-[0.12em] text-[#6f7b74]">Chi tiết theo phần</p>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {result.sectionResults.map((section) => (
                <div key={section.sectionId} className="rounded-[18px] bg-white px-4 py-4 shadow-sm ring-1 ring-[#eef2e8]">
                  <p className="text-[14px] font-black text-[#13251f]">{section.sectionTitle}</p>
                  <p className="mt-2 text-[22px] font-black text-[#2e6d2f]">
                    {section.correctCount}/{section.totalQuestions}
                  </p>
                  <p className="text-[12px] text-[#66756e]">
                    {Math.round((section.correctCount / section.totalQuestions) * 100)}% đúng
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-end gap-3">
            {footer}
          </div>
        </div>
      </div>
    </div>
  );
}

export function MockExamRoomView() {
  const searchParams = useSearchParams();
  const level = resolveLevel(searchParams.get("level"));
  return <MockExamRoomContent key={level} level={level} />;
}

function MockExamRoomContent({ level }: { level: ExamLevelCode }) {
  const fallbackExamData = useMemo(() => getMockExamRoomData(level), [level]);
  const [beExamData, setBeExamData] = useState<typeof fallbackExamData | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchBeExamData() {
      try {
        const exams = await getMockExams(level);
        if (exams.length > 0 && !cancelled) {
          const detail = await getMockExamDetail(exams[0].id);
          if (detail && detail.sections && detail.sections.length > 0 && !cancelled) {
            const getSectionIdByTitle = (title: string, index: number): ExamSectionId => {
              const lower = title.toLowerCase();
              if (lower.includes("nghe") || lower.includes("聴")) return "listening";
              if (lower.includes("từ vựng") || lower.includes("語彙")) return "kanji-vocab";
              if (lower.includes("ngữ pháp") || lower.includes("文法") || lower.includes("đọc") || lower.includes("読解")) return "grammar-reading";
              return index === 0 ? "kanji-vocab" : index === 1 ? "grammar-reading" : "listening";
            };

            let currentQId = 1;
            const mappedQuestions: typeof fallbackExamData.questions = [];
            detail.sections.forEach((sec, secIdx) => {
              const secId = getSectionIdByTitle(sec.title, secIdx);
              let secQNum = 1;
              sec.questions.forEach((q) => {
                mappedQuestions.push({
                  id: currentQId++,
                  sectionId: secId,
                  sectionTitle: sec.title,
                  sectionQuestionNumber: secQNum++,
                  instruction: "Hãy chọn đáp án đúng nhất cho câu hỏi sau:",
                  prompt: q.questionText,
                  options: q.options.map((o) => o.optionText),
                  correctOptionIndex: 0,
                });
              });
            });

            const mappedSections: typeof fallbackExamData.sections = detail.sections.map((sec, secIdx) => {
              const secId = getSectionIdByTitle(sec.title, secIdx);
              const secQuestions = mappedQuestions.filter((q) => q.sectionId === secId);
              return {
                id: secId,
                title: sec.title,
                totalQuestions: secQuestions.length,
                questionGroups: [secQuestions.map((q) => q.id)],
              };
            });

            if (mappedQuestions.length > 0) {
              setBeExamData({
                level,
                title: detail.title,
                roundLabel: "Đề thi chính thức",
                dateLabel: "Hệ thống JLPT",
                durationSeconds: detail.durationMinutes * 60,
                sections: mappedSections,
                questions: mappedQuestions,
              });
            }
          }
        }
      } catch {
        // Fallback to local data
      }
    }

    void fetchBeExamData();
    return () => {
      cancelled = true;
    };
  }, [level]);

  const examData = beExamData ?? fallbackExamData;
  const [remainingSeconds, setRemainingSeconds] = useState(examData.durationSeconds);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [currentQuestionId, setCurrentQuestionId] = useState(1);
  const [result, setResult] = useState<MockExamEvaluation | null>(null);
  const [resultOpen, setResultOpen] = useState(false);
  const hasSubmittedRef = useRef(false);

  useEffect(() => {
    if (remainingSeconds <= 0 || hasSubmittedRef.current) {
      return;
    }

    const timer = window.setInterval(() => {
      setRemainingSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [remainingSeconds]);

  useEffect(() => {
    if (remainingSeconds !== 0 || hasSubmittedRef.current) {
      return;
    }

    hasSubmittedRef.current = true;
    const autoResult = evaluateMockExam(examData, answers);
    setResult(autoResult);
    setResultOpen(true);
    showToast("warning", "Hết giờ làm bài. Hệ thống đã tự động nộp bài.");
  }, [answers, examData, remainingSeconds]);

  const questions = examData.questions;
  const currentQuestion = questions.find((question) => question.id === currentQuestionId) ?? questions[0];
  const currentSection = examData.sections.find((section) => section.id === currentQuestion.sectionId) ?? examData.sections[0];
  const currentQuestionIndex = questions.findIndex((question) => question.id === currentQuestion.id);

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    if (resultOpen) {
      return;
    }

    setAnswers((current) => ({
      ...current,
      [questionId]: optionIndex,
    }));
  };

  const jumpToQuestion = (questionId: number) => {
    setCurrentQuestionId(questionId);
    if (typeof window !== "undefined" && window.innerWidth < 1280) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToOffsetQuestion = (offset: number) => {
    const nextQuestion = questions[currentQuestionIndex + offset];
    if (!nextQuestion) {
      showToast("warning", offset > 0 ? "Bạn đang ở câu cuối cùng." : "Bạn đang ở câu đầu tiên.");
      return;
    }

    jumpToQuestion(nextQuestion.id);
  };

  const { auth } = useAuth();

  const handleSubmit = async () => {
    const confirmed = window.confirm("Bạn có chắc chắn muốn nộp bài làm hiện tại?");
    if (!confirmed) {
      return;
    }

    hasSubmittedRef.current = true;
    const nextResult = evaluateMockExam(examData, answers);
    setResult(nextResult);
    setResultOpen(true);
    showToast("success", `Đã nộp bài thành công. Bạn làm đúng ${nextResult.correctCount}/${nextResult.totalQuestions} câu.`);

    if (auth?.userId) {
      try {
        const examId = level === "N5" ? 1 : level === "N4" ? 2 : level === "N3" ? 3 : 4;
        const submissions = Object.entries(answers).map(([qId, optIdx]) => ({
          questionId: Number(qId),
          selectedOptionId: optIdx,
        }));
        await submitMockExam(examId, Number(auth.userId), submissions);
      } catch {
        // Fallback silently
      }
    }
  };

  const handleRetry = () => {
    hasSubmittedRef.current = false;
    setAnswers({});
    setCurrentQuestionId(1);
    setRemainingSeconds(examData.durationSeconds);
    setResult(null);
    setResultOpen(false);
  };

  return (
    <>
      <main className="min-h-screen bg-[#f2f2f2] px-4 py-4 text-[#111827] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1460px]">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/thi-thu"
              className="inline-flex items-center rounded-full border border-[#d4decb] bg-white px-4 py-2 text-sm font-semibold text-[#36554c] shadow-sm transition hover:bg-[#f7fbf3]"
            >
              Quay lại phòng thi
            </Link>

            <div className="inline-flex items-center gap-2 text-[15px] text-[#1f2937]">
              <span className="text-[20px] leading-none">EN</span>
              <span>English</span>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_520px]">
            <section className="min-w-0">
              <div className="mx-auto max-w-[760px] rounded-[18px] bg-[#97d95d] px-6 py-7 text-center shadow-[0_14px_30px_rgba(15,23,42,0.14)]">
                <p className="text-[22px] font-black italic tracking-[-0.03em] text-black sm:text-[28px]">
                  {examData.title}
                </p>
              </div>

              <div className="mt-8 rounded-[4px] bg-white px-7 py-12 shadow-[0_18px_40px_rgba(15,23,42,0.08)] sm:px-10 lg:px-14 lg:py-16">
                <div className="text-center">
                  <p className="text-[24px] font-black tracking-[-0.03em] text-[#00113b] sm:text-[32px]">
                    Mori Japanese Test
                  </p>
                  <p className="mt-3 text-[18px] font-black text-[#00113b] sm:text-[22px]">
                    {currentSection.title}
                  </p>
                </div>

                <div className="mt-14 whitespace-pre-line text-[18px] font-black leading-[1.5] tracking-[0.01em] text-black sm:text-[20px]">
                  {currentQuestion.instruction}
                </div>

                <div className="mt-12 text-[19px] leading-[2] text-black sm:text-[23px]">
                  <p>
                    <span className="mr-3 font-semibold">{currentQuestion.id}.</span>
                    {currentQuestion.prompt}
                  </p>
                </div>

                <div className="mt-12 space-y-10">
                  {currentQuestion.options.map((option, index) => {
                    const checked = answers[currentQuestion.id] === index;
                    return (
                      <label key={`${currentQuestion.id}-${index}`} className="flex cursor-pointer items-start gap-4 text-[18px] text-black sm:text-[21px]">
                        <input
                          type="radio"
                          name={`question-${currentQuestion.id}`}
                          checked={checked}
                          onChange={() => handleSelectOption(currentQuestion.id, index)}
                          disabled={resultOpen}
                          className="mt-2 h-6 w-6 accent-[#82cb47]"
                        />
                        <span>{index + 1}. {option}</span>
                      </label>
                    );
                  })}
                </div>

                <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#edf1e8] pt-8">
                  <button
                    type="button"
                    onClick={() => goToOffsetQuestion(-1)}
                    className="rounded-full border border-[#d6e3cf] bg-white px-5 py-3 text-[15px] font-bold text-[#476056] transition hover:bg-[#f5faef]"
                  >
                    Câu trước
                  </button>

                  <div className="text-center">
                    <p className="text-[14px] font-bold uppercase tracking-[0.16em] text-[#6f7b74]">
                      Câu hiện tại
                    </p>
                    <p className="mt-2 text-[17px] font-black text-[#17212b]">
                      {currentQuestion.id} / {questions.length}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => goToOffsetQuestion(1)}
                    className="rounded-full bg-[#97d95d] px-5 py-3 text-[15px] font-black text-black transition hover:brightness-105"
                  >
                    Câu tiếp theo
                  </button>
                </div>
              </div>
            </section>

            <aside className="min-w-0">
              <div className="rounded-[4px] border border-[#93d85c] bg-white shadow-[0_16px_38px_rgba(15,23,42,0.08)]">
                <div className="flex items-center justify-between gap-4 border-b border-[#93d85c] px-6 py-5">
                <div className="flex items-center gap-3 text-[#8ed051]">
                  <ClockIcon />
                  <span className="text-[34px] font-black leading-none">{formatRemaining(remainingSeconds)}</span>
                </div>

                <button
                  type="button"
                  onClick={handleSubmit}
                  className="rounded-[16px] bg-[#97d95d] px-6 py-4 text-[16px] font-black text-black transition hover:brightness-105"
                >
                  Nộp bài
                </button>
              </div>

                <div className="max-h-[calc(100vh-200px)] overflow-y-auto px-5 py-6">
                  <div className="space-y-7">
                    {examData.sections.map((section) => {
                      const isActiveSection = section.id === currentSection.id;
                      const sectionAnsweredCount = countSectionAnswers(section, answers);

                      return (
                        <section
                          key={section.id}
                          className={`rounded-[18px] px-4 py-5 transition ${
                            isActiveSection ? "bg-[#f5fde9]" : "bg-white"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => jumpToQuestion(section.questionGroups[0]?.[0] ?? 1)}
                            className="flex w-full items-center gap-4 text-left"
                          >
                            <div className="text-black">{getSectionIcon(section.id)}</div>
                            <div className="min-w-0">
                              <p className="text-[18px] font-black text-black">{section.title}</p>
                              <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px] text-[#6f7b74] shadow-sm">
                                <CheckIcon />
                                <span>Đã làm </span>
                                <span className="font-black text-[#ff4b4b]">{sectionAnsweredCount}</span>
                                <span>/ {section.totalQuestions} câu</span>
                              </div>
                            </div>
                          </button>

                          {isActiveSection ? (
                            <div className="mt-5 space-y-4">
                              {section.questionGroups.map((group, groupIndex) => (
                                <div key={`${section.id}-${groupIndex}`}>
                                  <p className="text-[16px] font-black text-black">Phần {groupIndex + 1}</p>
                                  <div className="mt-2 flex flex-wrap gap-2">
                                    {group.map((questionId) => {
                                      const isCurrent = questionId === currentQuestion.id;
                                      const isAnswered = answers[questionId] != null;

                                      return (
                                        <button
                                          key={questionId}
                                          type="button"
                                          onClick={() => jumpToQuestion(questionId)}
                                          className={`flex h-9 min-w-[34px] items-center justify-center rounded-[8px] border px-2 text-[16px] font-bold transition ${
                                            isCurrent
                                              ? "border-[#7bc548] bg-[#97d95d] text-black"
                                              : isAnswered
                                                ? "border-[#8fd05c] bg-[#eef9df] text-[#24432e]"
                                                : "border-[#b7b7b7] bg-white text-[#a1a1a1]"
                                          }`}
                                        >
                                          {questionId}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : null}
                        </section>
                      );
                    })}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <ResultModal
        open={resultOpen}
        onClose={() => setResultOpen(false)}
        result={result}
        footer={(
          <>
            <button
              type="button"
              onClick={handleRetry}
              className="rounded-full border border-[#d7e2d1] bg-white px-5 py-3 text-[14px] font-bold text-[#41574c] transition hover:bg-[#f6faf1]"
            >
              Làm lại đề
            </button>
            <Link
              href="/thi-thu"
              className="rounded-full bg-[#97d95d] px-5 py-3 text-[14px] font-black text-black transition hover:brightness-105"
            >
              Quay về phòng thi
            </Link>
          </>
        )}
      />
    </>
  );
}
