"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import teacherOneImage from "../../../../assets/gv/gv1.jpg";
import teacherTwoImage from "../../../../assets/gv/gv2.jpg";
import teacherThreeImage from "../../../../assets/gv/gv3.jpg";
import teacherFourImage from "../../../../assets/gv/gv4.jpg";
import teacherFiveImage from "../../../../assets/gv/gv5.png";
import {
  createCourseOrderPayment,
  getCourseDetail,
  getCourseLessons,
  getCourses,
  getLessonDetail,
  type CourseDetailResponse,
  type CourseLessonItemResponse,
  type LessonDetailResponse,
} from "@/lib/api";
import { getCourseDetailPreset, type CourseReviewPreset, type CourseTeacherPreset } from "@/features/courses/constants/course-detail-content";
import { useAuth } from "@/lib/auth-context";
import { showToast } from "@/shared/lib/toast-events";

type CourseDetailViewProps = {
  slug: string;
};

type ChapterLessonStats = {
  lessonCount: number;
  videoCount: number;
  textCount: number;
  quizCount: number;
};

const moneyFormatter = new Intl.NumberFormat("vi-VN");
const teacherAvatarMap: Record<string, StaticImageData> = {
  gv1: teacherOneImage,
  gv2: teacherTwoImage,
  gv3: teacherThreeImage,
  gv4: teacherFourImage,
  gv5: teacherFiveImage,
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1 text-[#ff7a00]">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} viewBox="0 0 24 24" className="h-5 w-5" fill={index < rating ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3.5l2.47 5.01 5.53.8-4 3.9.95 5.51L12 16.15 7.05 18.72 8 13.21 4 9.31l5.53-.8L12 3.5z" />
        </svg>
      ))}
    </div>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 text-white" fill="currentColor" aria-hidden="true">
      <path d="M8.25 6.75v10.5L17.25 12 8.25 6.75z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#17b24a]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5.5 12.5l4 4 9-10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-6 w-6 text-[#5f6f83] transition ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M6.75 9.75L12 15l5.25-5.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#7f8a99]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M9 6.75L15 12l-6 5.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#9aa4b1]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="5.5" y="10.5" width="13" height="9" rx="2.5" />
      <path d="M8.5 10.5v-2a3.5 3.5 0 017 0v2" strokeLinecap="round" />
    </svg>
  );
}

function VideoBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 text-[#0f766e]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4.75 7.25A2.5 2.5 0 017.25 4.75h7.5a2.5 2.5 0 012.5 2.5v9.5a2.5 2.5 0 01-2.5 2.5h-7.5a2.5 2.5 0 01-2.5-2.5v-9.5z" />
      <path d="M17.25 9.5l2.75-1.75v8.5l-2.75-1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TextBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 text-[#1d4ed8]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 4.75h10a2 2 0 012 2v10.5a2 2 0 01-2 2H7a2 2 0 01-2-2V6.75a2 2 0 012-2z" />
      <path d="M9 9h6M9 12.5h6M9 16h4" strokeLinecap="round" />
    </svg>
  );
}

function QuizBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 text-[#f97316]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 3.75a7.25 7.25 0 00-7.25 7.25c0 2.05.86 3.9 2.23 5.22V20l3.1-1.7c.62.14 1.27.2 1.92.2A7.25 7.25 0 1012 3.75z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 10a2 2 0 114 0c0 1.3-1.5 1.56-1.5 3M12 16.25h.01" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function formatDurationFromSeconds(totalSeconds: number) {
  const totalMinutes = Math.max(1, Math.round(totalSeconds / 60));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return `${minutes} phút`;
  }

  if (minutes === 0) {
    return `${hours} giờ`;
  }

  return `${hours} giờ ${minutes} phút`;
}

function buildChapterStats(lessons: LessonDetailResponse[]): ChapterLessonStats {
  return lessons.reduce<ChapterLessonStats>(
    (acc, lesson) => ({
      lessonCount: acc.lessonCount + 1,
      videoCount: acc.videoCount + lesson.videos.length,
      textCount: acc.textCount + lesson.texts.length,
      quizCount: acc.quizCount + (lesson.quiz ? 1 : 0),
    }),
    { lessonCount: 0, videoCount: 0, textCount: 0, quizCount: 0 },
  );
}

function buildAvatar(teacher: CourseTeacherPreset | CourseReviewPreset, className: string) {
  const imageSrc = "avatarKey" in teacher && teacher.avatarKey ? teacherAvatarMap[teacher.avatarKey] : null;

  if (imageSrc) {
    return (
      <div className={`relative overflow-hidden rounded-full ${className}`}>
        <Image src={imageSrc} alt={teacher.name} fill sizes="64px" className="object-cover" />
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center rounded-full bg-gradient-to-br text-white ${teacher.tone} ${className}`}>
      <span className="text-[13px] font-black uppercase">{teacher.initials}</span>
    </div>
  );
}

function buildLessonThumbnail(lesson: LessonDetailResponse | undefined, fallbackTone: string) {
  if (lesson?.videos[0]?.videoUrl) {
    return (
      <div className={`relative h-full w-full overflow-hidden rounded-[22px] bg-gradient-to-br ${fallbackTone}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_40%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(15,23,42,0.12),rgba(15,23,42,0.38))]" />
        <div className="relative flex h-full items-center justify-center">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-[20px] border border-white/60 bg-white/20 backdrop-blur-sm">
            <PlayIcon />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden rounded-[22px] bg-gradient-to-br ${fallbackTone}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_40%)]" />
      <div className="absolute inset-0 opacity-50">
        <div className="absolute -left-3 top-8 h-28 w-28 rounded-full border-[14px] border-white/30" />
        <div className="absolute right-4 top-5 h-20 w-20 rounded-full border-[10px] border-white/30" />
      </div>
      <div className="relative flex h-full items-center justify-center text-center text-[#083344]">
        <div>
          <p className="text-[13px] font-black uppercase tracking-[0.16em]">Lesson</p>
          <p className="mt-2 text-[34px] font-black leading-none">{lesson?.code ?? "Start"}</p>
        </div>
      </div>
    </div>
  );
}

export function CourseDetailView({ slug }: CourseDetailViewProps) {
  const router = useRouter();
  const { auth, isLoading: isAuthLoading } = useAuth();
  const [course, setCourse] = useState<CourseDetailResponse | null>(null);
  const [courseLessons, setCourseLessons] = useState<CourseLessonItemResponse[]>([]);
  const [lessonDetails, setLessonDetails] = useState<LessonDetailResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreatingPayment, setIsCreatingPayment] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [openChapterId, setOpenChapterId] = useState("chapter-1");
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    "part-a": true,
    "part-b": true,
  });

  useEffect(() => {
    let cancelled = false;

    async function loadCourse() {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const courseItems = await getCourses({ pageSize: 100 });
        if (cancelled) {
          return;
        }

        const matchedCourse = courseItems.find((item) => item.slug === slug);
        if (!matchedCourse) {
          throw new Error("Không tìm thấy khóa học phù hợp.");
        }

        const [courseDetail, lessons] = await Promise.all([
          getCourseDetail(matchedCourse.id),
          getCourseLessons(matchedCourse.id),
        ]);

        const lessonAggregates = await Promise.all(
          lessons.map(async (lesson) => {
            try {
              return await getLessonDetail(lesson.id);
            } catch {
              return null;
            }
          }),
        );

        if (cancelled) {
          return;
        }

        setCourse(courseDetail);
        setCourseLessons(lessons);
        setLessonDetails(lessonAggregates.filter((item): item is LessonDetailResponse => Boolean(item)));
      } catch (error) {
        if (cancelled) {
          return;
        }

        const message = error instanceof Error ? error.message : "Không thể tải chi tiết khóa học.";
        setErrorMessage(message);
        showToast("error", message);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadCourse();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const preset = useMemo(() => getCourseDetailPreset(slug, course?.levelCode), [course?.levelCode, slug]);

  const lessonDetailMap = useMemo(
    () => new Map(lessonDetails.map((lesson) => [lesson.code?.trim().toUpperCase() ?? "", lesson])),
    [lessonDetails],
  );

  const courseLessonMap = useMemo(
    () => new Map(courseLessons.map((lesson) => [lesson.code?.trim().toUpperCase() ?? "", lesson])),
    [courseLessons],
  );

  const unmatchedLessons = useMemo(() => {
    const presetLessonCodes = new Set(
      preset.chapters.flatMap((chapter) =>
        chapter.sections.flatMap((section) =>
          section.lessonCodes.map((code) => code.trim().toUpperCase())
        )
      )
    );
    return courseLessons.filter((lesson) => {
      const code = lesson.code?.trim().toUpperCase();
      return code && !presetLessonCodes.has(code);
    });
  }, [courseLessons, preset.chapters]);

  const totalVideoCount = useMemo(
    () => lessonDetails.reduce((acc, lesson) => acc + lesson.videos.length, 0),
    [lessonDetails],
  );
  const totalDurationSeconds = useMemo(
    () => lessonDetails.reduce((acc, lesson) => acc + lesson.videos.reduce((sum, video) => sum + (video.durationSeconds ?? 0), 0), 0),
    [lessonDetails],
  );

  const featuredLesson = useMemo(() => {
    const firstLessonCode = preset.chapters.flatMap((chapter) => chapter.sections.flatMap((section) => section.lessonCodes))[0];
    return firstLessonCode ? lessonDetailMap.get(firstLessonCode.trim().toUpperCase()) : lessonDetails[0];
  }, [lessonDetailMap, lessonDetails, preset.chapters]);

  const handleSectionToggle = (sectionId: string) => {
    setOpenSections((current) => ({ ...current, [sectionId]: !current[sectionId] }));
  };

  const handlePlaceholderAction = (label: string) => {
    showToast("warning", `${label} sẽ được nối ở bước học bài / thanh toán sau.`);
  };

  const handleLessonOpen = (lessonTitle: string) => {
    showToast("warning", `${lessonTitle} sẽ được nối sang màn học bài sau khi route lesson hoàn thiện.`);
  };

  const handlePurchaseCourse = async () => {
    if (!course) {
      return;
    }

    if (course.isFree) {
      showToast("warning", "Khóa học này đang miễn phí, bạn chưa cần thanh toán.");
      return;
    }

    if (isAuthLoading) {
      showToast("warning", "Hệ thống đang kiểm tra đăng nhập, bạn chờ giúp mình một chút nhé.");
      return;
    }

    if (!auth?.userId) {
      showToast("warning", "Bạn cần đăng nhập trước khi thanh toán khóa học.");
      router.push("/auth");
      return;
    }

    try {
      setIsCreatingPayment(true);
      const payment = await createCourseOrderPayment({
        userId: auth.userId,
        courseId: course.id,
      });

      window.location.assign(payment.paymentUrl);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Không thể khởi tạo giao dịch VNPAY.";
      showToast("error", message);
    } finally {
      setIsCreatingPayment(false);
    }
  };

  const handleLessonNavigate = (lessonId?: string, lessonTitle?: string) => {
    if (!lessonId) {
      handleLessonOpen(lessonTitle ?? "Bài học");
      return;
    }

    router.push(`/bai-hoc/${lessonId}`);
  };

  if (isLoading) {
    return (
      <main className="min-h-[calc(100svh-76px)] bg-[#f6f8fc]">
        <section className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
            <div className="h-[360px] animate-pulse rounded-[24px] bg-white" />
            <div className="space-y-4">
              <div className="h-16 animate-pulse rounded-[24px] bg-white" />
              <div className="h-48 animate-pulse rounded-[24px] bg-white" />
              <div className="h-14 animate-pulse rounded-full bg-white" />
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (!course) {
    return (
      <main className="min-h-[calc(100svh-76px)] bg-[#f6f8fc]">
        <section className="mx-auto max-w-[960px] px-4 py-16 text-center sm:px-6 lg:px-8">
          <h1 className="text-[32px] font-black text-[#21344f]">Không tìm thấy khóa học</h1>
          <p className="mt-4 text-[16px] text-[#6c7a90]">{errorMessage || "Slug hiện tại chưa trỏ tới một khóa học hợp lệ."}</p>
          <Link
            href="/khoa-hoc"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[#44b649] px-6 py-3 text-[15px] font-bold text-white transition hover:bg-[#339b39]"
          >
            Quay lại danh mục
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100svh-76px)] bg-[#f6f8fc]">
      <section className="mx-auto max-w-[1280px] px-4 pb-8 pt-5 sm:px-6 lg:px-8">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="overflow-hidden rounded-[24px] bg-white shadow-[0_16px_34px_rgba(15,23,42,0.08)]">
            <div className="grid gap-0 xl:grid-cols-[1.12fr_0.88fr]">
              <div className="relative min-h-[350px] overflow-hidden bg-[linear-gradient(135deg,#fefefe_0%,#eef7ff_35%,#d4edff_100%)] px-7 py-7 sm:px-8">
                <div className="absolute inset-y-0 right-0 hidden w-[145px] rounded-l-[30px] bg-[linear-gradient(180deg,#52cf59_0%,#0d4b4b_36%,#0d4b4b_100%)] xl:block" />
                <div className="absolute bottom-0 right-0 hidden h-[112px] w-[145px] rounded-tl-[24px] bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.1),transparent_30%),radial-gradient(circle_at_60%_50%,rgba(255,255,255,0.08),transparent_25%)] xl:block" />

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="max-w-[330px]">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.12em] text-[#0f5252] shadow-sm">
                      <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#5ecb5a] text-white">
                        <VideoBadgeIcon />
                      </span>
                      {preset.seriesName}
                    </div>

                    <h1 className="mt-5 text-[52px] font-black uppercase leading-[0.9] tracking-[-0.08em] text-[#0f5252] sm:text-[72px]">
                      {course.levelCode ?? course.title}
                    </h1>

                    <div className="mt-6 rounded-[22px] bg-[#ffe100] px-4 py-3 text-[#12424a] shadow-[0_14px_24px_rgba(255,225,0,0.18)]">
                      <ul className="space-y-1 text-[16px] font-black tracking-tight">
                        {preset.summaryBullets.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePlaceholderAction("Xem video giới thiệu")}
                    className="absolute left-1/2 top-1/2 inline-flex h-14 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[16px] border border-white/70 bg-white/20 px-6 backdrop-blur-sm transition hover:bg-white/28"
                  >
                    <PlayIcon />
                  </button>
                </div>
              </div>

              <div className="bg-[#f6f8fc] px-6 py-7 sm:px-7">
                <p className="text-[15px] font-black uppercase tracking-[0.12em] text-[#0f5252]">{preset.seriesName}</p>
                <h2 className="mt-2 text-[46px] font-black uppercase leading-[0.92] tracking-[-0.08em] text-[#0f5252]">
                  {preset.headline}
                </h2>
                <p className="mt-4 text-[17px] leading-7 text-[#20314d]">{preset.subtitle}</p>

                <div className="mt-4 flex items-center gap-3 text-[16px]">
                  <StarRating rating={5} />
                  <span className="font-semibold text-[#ff7a00]">5/5</span>
                  <span className="text-[#738196]">({preset.reviewCountLabel})</span>
                </div>

                <div className="mt-6">
                  <p className="text-[16px] font-black text-[#21344f]">Giáo viên phụ trách</p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {preset.teachers.map((teacher) => (
                      <div key={teacher.name} className="inline-flex items-center gap-2.5 rounded-full bg-white px-3 py-2 shadow-[0_8px_20px_rgba(15,23,42,0.06)]">
                        {buildAvatar(teacher, "h-9 w-9 shrink-0")}
                        <div>
                          <p className="text-[14px] font-bold text-[#21344f]">{teacher.name}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-[24px] bg-white px-5 py-4 text-center shadow-[0_14px_30px_rgba(15,23,42,0.08)]">
                  <div className="flex items-start justify-center gap-2">
                    <span className="text-[40px] font-black leading-none tracking-[-0.06em] text-[#0f5252]">{moneyFormatter.format(course.price)}</span>
                    <span className="pt-1 text-[16px] font-black uppercase text-[#0f5252]">VND</span>
                  </div>
                  <p className="mt-2.5 text-[16px] text-[#23344d]">
                    Thời gian học <span className="font-black">{course.durationMonths ?? 0} tháng</span>
                  </p>
                  <div className="mt-3 inline-flex rounded-full border border-[#0f766e] bg-[#dcfce7] px-4 py-1.5 text-[13px] font-bold text-[#0f5252]">
                    {preset.bonusLabel}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void handlePurchaseCourse()}
                  disabled={isCreatingPayment}
                  className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#ff730a] px-6 py-3.5 text-[15px] font-black uppercase tracking-[0.04em] text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isCreatingPayment ? "Đang chuyển tới VNPAY..." : "Mua ngay"}
                </button>
              </div>
            </div>
          </div>

          <aside className="hidden xl:block">
            <div className="sticky top-[106px] space-y-6">
              <div className="rounded-[24px] border border-[#d8dde6] bg-white px-5 py-5 shadow-[0_14px_28px_rgba(15,23,42,0.06)]">
                <h3 className="text-[18px] font-black text-[#21344f]">Mục tiêu khóa học</h3>
                <div className="mt-4 space-y-4">
                  {preset.goals.map((goal) => (
                    <div key={goal} className="flex gap-3">
                      <CheckIcon />
                      <p className="text-[16px] leading-7 text-[#1e2f49]">{goal}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[24px] bg-white px-5 py-5 shadow-[0_14px_28px_rgba(15,23,42,0.06)]">
                <h3 className="text-[18px] font-black text-[#21344f]">Đánh giá của học viên</h3>
                <div className="mt-4 space-y-5">
                  {preset.reviews.map((review) => (
                    <article key={review.name} className="border-b border-[#edf1f5] pb-5 last:border-b-0 last:pb-0">
                      <div className="flex items-start gap-3">
                        {buildAvatar(review, "h-11 w-11 shrink-0")}
                        <div className="min-w-0">
                          <p className="text-[15px] font-black text-[#21344f]">{review.name}</p>
                          <div className="mt-1">
                            <StarRating rating={review.rating} />
                          </div>
                        </div>
                      </div>
                      <p className="mt-3 text-[15px] leading-6.5 text-[#27384f]">{review.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-7 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <div className="overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#fffdf4_0%,#fff8e5_100%)] px-4 py-4 shadow-[0_16px_30px_rgba(15,23,42,0.08)] sm:px-5">
              <div className="grid gap-4 md:grid-cols-[210px_minmax(0,1fr)_88px] md:items-center">
                <div className="h-[130px] overflow-hidden rounded-[24px]">
                  {buildLessonThumbnail(featuredLesson, "from-[#d7d9dd] to-[#9aa4b2]")}
                </div>

                <div>
                  <p className="text-[16px] text-[#22344d]">{preset.chapters[1]?.title ?? preset.chapters[0]?.title}</p>
                  <p className="mt-2.5 text-[18px] font-black text-[#0f5252]">
                    {preset.chapters[1]?.accentLabel ?? featuredLesson?.title ?? "Bắt đầu học"}
                    <span className="ml-1 text-[#ff8a00]">✦</span>
                  </p>
                </div>

                <div className="flex justify-center md:justify-end">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-[5px] border-[#f2efe3] text-[16px] font-black text-[#49566a]">
                    0%
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <h3 className="text-[22px] font-black text-[#21344f]">Chương trình học</h3>
              <p className="mt-1.5 text-[16px] text-[#23344d]">
                {preset.chapters.length} chương • {totalVideoCount} video bài giảng • {formatDurationFromSeconds(totalDurationSeconds)}
              </p>
            </div>

            <div className="mt-5 space-y-4">
              {preset.chapters.map((chapter) => {
                const chapterLessons = chapter.sections.flatMap((section) =>
                  section.lessonCodes
                    .map((code) => lessonDetailMap.get(code.trim().toUpperCase()))
                    .filter((item): item is LessonDetailResponse => Boolean(item)),
                );
                const chapterStats = buildChapterStats(chapterLessons);
                const isOpen = openChapterId === chapter.id;

                return (
                  <section key={chapter.id} className="overflow-hidden rounded-[24px] bg-white shadow-[0_14px_28px_rgba(15,23,42,0.06)]">
                    <button
                      type="button"
                      onClick={() => setOpenChapterId((current) => (current === chapter.id ? "" : chapter.id))}
                      className={`grid w-full gap-4 px-4 py-4 text-left sm:grid-cols-[82px_minmax(0,1fr)_64px] sm:items-center sm:px-5 ${chapter.tone ? `bg-gradient-to-r ${chapter.tone}` : "bg-[#f8fafc]"}`}
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-white/75 shadow-sm">
                        <span className="text-[16px] font-black text-[#0f5252]">{chapter.id === "intro" ? "入" : "章"}</span>
                      </div>

                      <div>
                        <p className="text-[15px] font-black uppercase tracking-[0.06em] text-[#0f5252]">{chapter.title}</p>
                        <p className="mt-1 text-[15px] text-[#22344d]">{chapter.description}</p>
                        <p className="mt-1.5 text-[14px] text-[#3d506a]">
                          {chapterStats.videoCount} video • {chapterStats.textCount} bài đọc • {chapterStats.quizCount} bài test
                        </p>
                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/70">
                          <div className="h-full w-[8%] rounded-full bg-[#7fd152]" />
                        </div>
                        <p className="mt-1 text-[14px] font-bold text-[#20344d]">0%</p>
                      </div>

                      <div className="flex justify-end">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#50c54a] shadow-sm">
                          <ChevronIcon open={isOpen} />
                        </span>
                      </div>
                    </button>

                    {isOpen && chapter.sections.length > 0 ? (
                      <div className="px-4 pb-4 pt-1 sm:px-5">
                        {chapter.sections.map((section) => {
                          const sectionLessons = section.lessonCodes
                            .map((code) => ({
                              detail: lessonDetailMap.get(code.trim().toUpperCase()),
                              listItem: courseLessonMap.get(code.trim().toUpperCase()),
                            }))
                            .filter((item) => item.detail || item.listItem);

                          const sectionOpen = openSections[section.id] ?? true;

                          return (
                            <div key={section.id} className="border-b border-[#edf1f5] py-4 last:border-b-0">
                              <button
                                type="button"
                                onClick={() => handleSectionToggle(section.id)}
                                className="flex w-full items-center gap-4 text-left"
                              >
                                <p className="text-[19px] font-black tracking-tight text-[#0f4460]">{section.title}</p>
                                <span className="h-px flex-1 bg-[#d7dde6]" />
                                {sectionOpen ? <ChevronIcon open /> : <ArrowRightIcon />}
                              </button>

                              {sectionOpen ? (
                                <div className="mt-4 space-y-3">
                                  {sectionLessons.length > 0 ? (
                                    sectionLessons.map(({ detail, listItem }) => {
                                      const lessonCode = detail?.code ?? listItem?.code ?? "";
                                      const lessonTitle = detail?.title ?? listItem?.title ?? "Bài học";
                                      const videoCount = detail?.videos.length ?? 0;
                                      const textCount = detail?.texts.length ?? 0;
                                      const quizCount = detail?.quiz ? 1 : 0;
                                      const isPreview = detail?.isPreview ?? listItem?.isPreview ?? false;

                                      return (
                                        <button
                                          key={lessonCode || lessonTitle}
                                          type="button"
                                          onClick={() => handleLessonNavigate(detail?.id ?? listItem?.id, lessonTitle)}
                                          className="flex w-full items-center gap-3 rounded-[16px] border border-[#edf1f5] bg-[#fbfcfe] px-3.5 py-2.5 text-left transition hover:border-[#cfe3d0] hover:bg-white"
                                        >
                                          <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#dff8dc]">
                                            {videoCount > 0 ? <VideoBadgeIcon /> : textCount > 0 ? <TextBadgeIcon /> : <QuizBadgeIcon />}
                                          </div>

                                          <div className="min-w-0 flex-1">
                                            <div className="flex items-center gap-2">
                                              <p className="truncate text-[15px] font-black text-[#1f324b]">{lessonTitle}</p>
                                              {isPreview ? (
                                                <span className="rounded-full bg-[#e6ffe9] px-2 py-0.5 text-[11px] font-black uppercase text-[#219653]">
                                                  Preview
                                                </span>
                                              ) : null}
                                            </div>
                                            <p className="mt-1 text-[12px] text-[#6b7a8f]">
                                              {videoCount} video • {textCount} bài đọc • {quizCount} bài test
                                            </p>
                                          </div>

                                          {isPreview ? <ArrowRightIcon /> : <LockIcon />}
                                        </button>
                                      );
                                    })
                                  ) : (
                                    <div className="rounded-[18px] border border-dashed border-[#d8dee8] px-4 py-4 text-[14px] text-[#7b8798]">
                                      Chương này đang chờ đồng bộ lesson chi tiết từ API.
                                    </div>
                                  )}
                                </div>
                              ) : null}
                            </div>
                          );
                        })}
                      </div>
                    ) : null}
                  </section>
                );
              })}

              {/* Dynamic Fallback Chapter for Backend-only Lessons */}
              {unmatchedLessons.length > 0 && (
                <section className="overflow-hidden rounded-[24px] bg-white shadow-[0_14px_28px_rgba(15,23,42,0.06)] border border-dashed border-emerald-300">
                  <button
                    type="button"
                    onClick={() => setOpenChapterId((current) => (current === "chapter-fallback" ? "" : "chapter-fallback"))}
                    className="grid w-full gap-4 px-4 py-4 text-left sm:grid-cols-[82px_minmax(0,1fr)_64px] sm:items-center sm:px-5 bg-[#fafbfd] border-b border-slate-100"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-emerald-100 shadow-sm">
                      <span className="text-[16px] font-black text-[#0f5252]">新</span>
                    </div>

                    <div>
                      <p className="text-[15px] font-black uppercase tracking-[0.06em] text-[#0f5252]">Bài học bổ trợ & mở rộng</p>
                      <p className="mt-1 text-[15px] text-[#22344d]">Các nội dung thực hành và bài giảng mới cập nhật từ hệ thống.</p>
                      <p className="mt-1.5 text-[14px] text-[#3d506a]">
                        {unmatchedLessons.length} bài học mới
                      </p>
                    </div>

                    <div className="flex justify-end">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#50c54a] shadow-sm">
                        <ChevronIcon open={openChapterId === "chapter-fallback"} />
                      </span>
                    </div>
                  </button>

                  {openChapterId === "chapter-fallback" && (
                    <div className="px-4 pb-4 pt-4 sm:px-5 space-y-3">
                      {unmatchedLessons.map((lesson) => {
                        const detail = lessonDetailMap.get(lesson.code?.trim().toUpperCase() ?? "");
                        const videoCount = detail?.videos.length ?? 0;
                        const textCount = detail?.texts.length ?? 0;
                        const quizCount = detail?.quiz ? 1 : 0;
                        
                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => handleLessonNavigate(lesson.id, lesson.title)}
                            className="flex w-full items-center gap-3 rounded-[16px] border border-[#edf1f5] bg-[#fbfcfe] px-3.5 py-2.5 text-left transition hover:border-[#cfe3d0] hover:bg-white"
                          >
                            <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#dff8dc]">
                              {videoCount > 0 ? <VideoBadgeIcon /> : textCount > 0 ? <TextBadgeIcon /> : <QuizBadgeIcon />}
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <p className="truncate text-[15px] font-black text-[#1f324b]">{lesson.title}</p>
                                {lesson.isPreview ? (
                                  <span className="rounded-full bg-[#e6ffe9] px-2 py-0.5 text-[11px] font-black uppercase text-[#219653]">
                                    Preview
                                  </span>
                                ) : null}
                              </div>
                              <p className="mt-1 text-[12px] text-[#6b7a8f]">
                                {videoCount > 0 ? `${videoCount} video` : ""} {textCount > 0 ? `• ${textCount} bài đọc` : ""} {quizCount > 0 ? `• ${quizCount} bài test` : ""}
                              </p>
                            </div>
                            {lesson.isPreview ? <ArrowRightIcon /> : <LockIcon />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </section>
              )}
            </div>
          </div>

          <aside className="space-y-6 xl:hidden">
            <div className="rounded-[24px] border border-[#d8dde6] bg-white px-5 py-5 shadow-[0_14px_28px_rgba(15,23,42,0.06)]">
              <h3 className="text-[18px] font-black text-[#21344f]">Mục tiêu khóa học</h3>
              <div className="mt-4 space-y-4">
                {preset.goals.map((goal) => (
                  <div key={goal} className="flex gap-3">
                    <CheckIcon />
                    <p className="text-[16px] leading-7 text-[#1e2f49]">{goal}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] bg-white px-5 py-5 shadow-[0_14px_28px_rgba(15,23,42,0.06)]">
              <h3 className="text-[18px] font-black text-[#21344f]">Đánh giá của học viên</h3>
              <div className="mt-4 space-y-5">
                {preset.reviews.map((review) => (
                  <article key={review.name} className="border-b border-[#edf1f5] pb-5 last:border-b-0 last:pb-0">
                    <div className="flex items-start gap-3">
                      {buildAvatar(review, "h-11 w-11 shrink-0")}
                      <div className="min-w-0">
                        <p className="text-[15px] font-black text-[#21344f]">{review.name}</p>
                        <div className="mt-1">
                          <StarRating rating={review.rating} />
                        </div>
                      </div>
                    </div>
                    <p className="mt-3 text-[15px] leading-6.5 text-[#27384f]">{review.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
