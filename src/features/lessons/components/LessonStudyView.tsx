"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type SyntheticEvent } from "react";
import {
  createLessonDiscussion,
  createLessonDiscussionReply,
  getCourseDetail,
  getCourseLessons,
  getLessonDiscussions,
  getLessonDetail,
  getUserCourseLessonProgressSummary,
  getUserCourseDetail,
  likeLessonDiscussion,
  submitLessonQuiz,
  unlikeLessonDiscussion,
  updateUserLessonProgress,
  type CreateLessonDiscussionRequest,
  type CourseDetailResponse,
  type CourseLessonItemResponse,
  type LessonDetailResponse,
  type LessonDiscussionItemResponse,
  type QuizSubmissionResultResponse,
  type UpdateUserLessonProgressResponse,
  type UserCourseLessonProgressSummaryResponse,
} from "@/lib/api";
import {
  getCourseDetailPreset,
  type CourseChapterPreset,
} from "@/features/courses/constants/course-detail-content";
import { useAuth } from "@/lib/auth-context";
import { showToast } from "@/shared/lib/toast-events";

type LessonStudyViewProps = {
  lessonId: string;
};

function ChevronIcon({ open = false }: { open?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-5 w-5 transition ${open ? "rotate-90" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
      <path d="M9 6.75L15 12 9 17.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#1f2f49]" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <circle cx="11" cy="11" r="6.75" />
      <path d="M16 16l4 4" strokeLinecap="round" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 text-white" fill="currentColor" aria-hidden="true">
      <path d="M8.25 6.75v10.5L17.25 12 8.25 6.75z" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="5.5" y="10.5" width="13" height="9" rx="2.5" />
      <path d="M8.5 10.5v-2a3.5 3.5 0 017 0v2" strokeLinecap="round" />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 text-[#40c95a]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4.75 7.25A2.5 2.5 0 017.25 4.75h7.5a2.5 2.5 0 012.5 2.5v9.5a2.5 2.5 0 01-2.5 2.5h-7.5a2.5 2.5 0 01-2.5-2.5v-9.5z" />
      <path d="M17.25 9.5l2.75-1.75v8.5l-2.75-1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TextIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 text-[#40c95a]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 4.75h10a2 2 0 012 2v10.5a2 2 0 01-2 2H7a2 2 0 01-2-2V6.75a2 2 0 012-2z" />
      <path d="M9 9h6M9 12.5h6M9 16h4" strokeLinecap="round" />
    </svg>
  );
}

function QuizIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 text-[#40c95a]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 3.75a7.25 7.25 0 00-7.25 7.25c0 2.05.86 3.9 2.23 5.22V20l3.1-1.7c.62.14 1.27.2 1.92.2A7.25 7.25 0 1012 3.75z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 10a2 2 0 114 0c0 1.3-1.5 1.56-1.5 3M12 16.25h.01" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 text-[#40c95a]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l2.5 1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#0d4c4d]" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M5 7h14M5 12h14M5 17h14" strokeLinecap="round" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#0d4c4d]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M6.75 6h10.5A2.25 2.25 0 0119.5 8.25v6a2.25 2.25 0 01-2.25 2.25h-7l-3.75 2v-2A2.25 2.25 0 014.5 14.25v-6A2.25 2.25 0 016.75 6z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 20s-6.75-4.35-8.6-8.17C2.12 9.2 3.02 6 6.44 6c2.04 0 3.02 1.14 3.56 2.05C10.54 7.14 11.52 6 13.56 6 16.98 6 17.88 9.2 16.6 11.83 14.75 15.65 8 20 8 20" strokeLinecap="round" strokeLinejoin="round" transform="translate(2 0)" />
    </svg>
  );
}

function StickerIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="4.5" y="4.5" width="15" height="15" rx="3.5" />
      <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none" />
      <path d="M8.5 14c1 .9 2.2 1.35 3.5 1.35S14.5 14.9 15.5 14" strokeLinecap="round" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M20 4L9 15" strokeLinecap="round" />
      <path d="M20 4l-7 16-2.5-6.5L4 11 20 4z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function formatMinutesFromSeconds(totalSeconds?: number | null) {
  const minutes = Math.max(1, Math.round((totalSeconds ?? 0) / 60));
  return `0h${String(minutes).padStart(2, "0")}'`;
}

function formatPlaybackTime(totalSeconds?: number | null) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds ?? 0));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function normalizeProgressPercent(value: number) {
  return Math.round(Math.min(100, Math.max(0, value)) * 100) / 100;
}

function buildLessonCardTone(index: number) {
  const tones = [
    "from-[#f6f1df] to-[#d7ffe3]",
    "from-[#f9e7d4] to-[#d9ffe3]",
    "from-[#e9f7ef] to-[#d9f6ff]",
    "from-[#f8eed9] to-[#e4f9d5]",
  ];

  return tones[index % tones.length];
}

function formatDiscussionDate(value: string) {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(parsed);
}

function buildInitials(name: string) {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) {
    return "GU";
  }

  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function buildDiscussionTone(seed: string) {
  const tones = [
    "from-[#59cf62] to-[#22a653]",
    "from-[#5cd06a] to-[#1ca35a]",
    "from-[#f7d4e6] to-[#b57dee]",
    "from-[#7bd8ff] to-[#3794d5]",
    "from-[#ffcc7a] to-[#ff8a00]",
  ];

  const hash = seed.split("").reduce((total, character) => total + character.charCodeAt(0), 0);
  return tones[hash % tones.length];
}

function countDiscussionItems(items: LessonDiscussionItemResponse[]): number {
  return items.reduce((total, item) => total + 1 + countDiscussionItems(item.replies), 0);
}

function updateDiscussionTree(
  items: LessonDiscussionItemResponse[],
  discussionId: string,
  updater: (item: LessonDiscussionItemResponse) => LessonDiscussionItemResponse,
): LessonDiscussionItemResponse[] {
  return items.map((item) => {
    if (item.id === discussionId) {
      return updater(item);
    }

    if (item.replies.length === 0) {
      return item;
    }

    return {
      ...item,
      replies: updateDiscussionTree(item.replies, discussionId, updater),
    };
  });
}

function appendDiscussionReply(
  items: LessonDiscussionItemResponse[],
  discussionId: string,
  reply: LessonDiscussionItemResponse,
): LessonDiscussionItemResponse[] {
  return items.map((item) => {
    if (item.id === discussionId) {
      return {
        ...item,
        replyCount: item.replyCount + 1,
        replies: [...item.replies, reply],
      };
    }

    if (item.replies.length === 0) {
      return item;
    }

    return {
      ...item,
      replies: appendDiscussionReply(item.replies, discussionId, reply),
    };
  });
}

function findLessonLocation(chapters: CourseChapterPreset[], lessonCode?: string | null) {
  const normalizedLessonCode = lessonCode?.trim().toUpperCase();
  if (!normalizedLessonCode) {
    return { chapter: chapters[0] ?? null, section: chapters[0]?.sections[0] ?? null };
  }

  for (const chapter of chapters) {
    for (const section of chapter.sections) {
      if (section.lessonCodes.some((code) => code.trim().toUpperCase() === normalizedLessonCode)) {
        return { chapter, section };
      }
    }
  }

  return { chapter: chapters[0] ?? null, section: chapters[0]?.sections[0] ?? null };
}

export function LessonStudyView({ lessonId }: LessonStudyViewProps) {
  const router = useRouter();
  const { auth, profile, isLoading: isAuthLoading } = useAuth();
  const [course, setCourse] = useState<CourseDetailResponse | null>(null);
  const [currentLesson, setCurrentLesson] = useState<LessonDetailResponse | null>(null);
  const [courseLessons, setCourseLessons] = useState<CourseLessonItemResponse[]>([]);
  const [lessonDetails, setLessonDetails] = useState<LessonDetailResponse[]>([]);
  const [hasPurchasedAccess, setHasPurchasedAccess] = useState<boolean | null>(null);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"lesson" | "quiz">("lesson");
  const [sidebarView, setSidebarView] = useState<"lessons" | "discussion">("lessons");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  const [playingLessonId, setPlayingLessonId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [courseProgressSummary, setCourseProgressSummary] = useState<UserCourseLessonProgressSummaryResponse | null>(null);
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmissionResult, setQuizSubmissionResult] = useState<QuizSubmissionResultResponse | null>(null);
  const [isQuizSubmitting, setIsQuizSubmitting] = useState(false);
  const [discussionItems, setDiscussionItems] = useState<LessonDiscussionItemResponse[]>([]);
  const [isDiscussionLoading, setIsDiscussionLoading] = useState(false);
  const [discussionErrorMessage, setDiscussionErrorMessage] = useState("");
  const [newDiscussionContent, setNewDiscussionContent] = useState("");
  const [isDiscussionSubmitting, setIsDiscussionSubmitting] = useState(false);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [activeReplyDiscussionId, setActiveReplyDiscussionId] = useState<string | null>(null);
  const [replySubmittingDiscussionId, setReplySubmittingDiscussionId] = useState<string | null>(null);
  const [likeLoadingMap, setLikeLoadingMap] = useState<Record<string, boolean>>({});
  const videoElementRef = useRef<HTMLVideoElement | null>(null);
  const videoResumeKeyRef = useRef<string | null>(null);
  const lastSyncedSecondRef = useRef<number>(-1);
  const completionSyncedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    async function loadLessonPage() {
      setIsLoading(true);
      setErrorMessage("");
      setSelectedQuizAnswers({});
      setQuizSubmissionResult(null);

      try {
        const lesson = await getLessonDetail(lessonId);
        const [courseDetail, lessons] = await Promise.all([
          getCourseDetail(lesson.courseId),
          getCourseLessons(lesson.courseId),
        ]);

        const lessonAggregates = await Promise.all(
          lessons.map(async (item) => {
            try {
              return await getLessonDetail(item.id);
            } catch {
              return null;
            }
          }),
        );

        if (cancelled) {
          return;
        }

        setCurrentLesson(lesson);
        setCourse(courseDetail);
        setCourseLessons(lessons);
        setLessonDetails(lessonAggregates.filter((item): item is LessonDetailResponse => Boolean(item)));
      } catch (error) {
        if (cancelled) {
          return;
        }

        const message = error instanceof Error ? error.message : "Khong the tai bai hoc.";
        setErrorMessage(message);
        showToast("error", message);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadLessonPage();

    return () => {
      cancelled = true;
    };
  }, [lessonId]);

  useEffect(() => {
    let cancelled = false;

    async function checkAccess() {
      if (!course || !currentLesson) {
        return;
      }

      if (course.isFree || currentLesson.isPreview) {
        setHasPurchasedAccess(true);
        return;
      }

      if (isAuthLoading) {
        setHasPurchasedAccess(null);
        return;
      }

      if (!auth?.userId) {
        setHasPurchasedAccess(false);
        return;
      }

      setHasPurchasedAccess(null);

      try {
        const userCourse = await getUserCourseDetail(auth.userId, course.id);
        if (cancelled) {
          return;
        }

        setHasPurchasedAccess(Boolean(userCourse && ["active", "completed"].includes(userCourse.status.toLowerCase())));
      } catch {
        if (!cancelled) {
          setHasPurchasedAccess(false);
        }
      }
    }

    void checkAccess();

    return () => {
      cancelled = true;
    };
  }, [auth?.userId, course, currentLesson, isAuthLoading]);

  useEffect(() => {
    let cancelled = false;

    async function loadLessonProgressSummary() {
      if (!auth?.userId || !course) {
        setCourseProgressSummary(null);
        return;
      }

      try {
        const summary = await getUserCourseLessonProgressSummary(auth.userId, course.id);
        if (!cancelled) {
          setCourseProgressSummary(summary);
        }
      } catch {
        if (!cancelled) {
          setCourseProgressSummary(null);
        }
      }
    }

    void loadLessonProgressSummary();

    return () => {
      cancelled = true;
    };
  }, [auth?.userId, course]);

  useEffect(() => {
    let cancelled = false;

    async function loadDiscussions() {
      if (!currentLesson?.id) {
        return;
      }

      setIsDiscussionLoading(true);
      setDiscussionErrorMessage("");
      setReplyDrafts({});
      setActiveReplyDiscussionId(null);

      try {
        const items = await getLessonDiscussions(currentLesson.id, auth?.userId);
        if (cancelled) {
          return;
        }

        setDiscussionItems(items);
      } catch (error) {
        if (cancelled) {
          return;
        }

        const message = error instanceof Error ? error.message : "Khong the tai hoi dap bai hoc.";
        setDiscussionErrorMessage(message);
        setDiscussionItems([]);
      } finally {
        if (!cancelled) {
          setIsDiscussionLoading(false);
        }
      }
    }

    void loadDiscussions();

    return () => {
      cancelled = true;
    };
  }, [auth?.userId, currentLesson?.id]);

  const preset = useMemo(
    () => getCourseDetailPreset(course?.slug ?? "", course?.levelCode),
    [course?.levelCode, course?.slug],
  );

  const lessonProgressMap = useMemo(
    () => new Map((courseProgressSummary?.lessonProgresses ?? []).map((item) => [item.lessonId, item])),
    [courseProgressSummary],
  );

  const currentLessonProgress = currentLesson ? lessonProgressMap.get(currentLesson.id) ?? null : null;

  const mergeLessonProgressUpdate = (result: UpdateUserLessonProgressResponse) => {
    setCourseProgressSummary((current) => {
      const previousItems = current?.lessonProgresses ?? [];
      const nextItems = [
        result.lessonProgress,
        ...previousItems.filter((item) => item.lessonId !== result.lessonProgress.lessonId),
      ];

      return {
        courseId: course?.id ?? current?.courseId ?? "",
        courseProgressPercent: result.courseProgressPercent,
        completedLessons: result.completedLessons,
        totalLessons: result.totalLessons,
        currentLessonId: result.currentLessonId ?? result.lessonProgress.lessonId,
        lessonProgresses: nextItems,
      };
    });
  };

  const syncLessonProgress = async (
    payload: {
      progressPercent?: number;
      status?: string;
      lastVideoId?: string | null;
      lastPositionSeconds?: number | null;
      markCompleted?: boolean;
    },
    options?: { silent?: boolean },
  ) => {
    if (!auth?.userId || !currentLesson) {
      return false;
    }

    try {
      const result = await updateUserLessonProgress(auth.userId, currentLesson.id, payload);
      mergeLessonProgressUpdate(result);
      return true;
    } catch (error) {
      if (!options?.silent) {
        showToast("error", error instanceof Error ? error.message : "Không thể cập nhật tiến độ bài học.");
      }
      return false;
    }
  };

  const lessonDetailMap = useMemo(
    () => new Map(lessonDetails.map((lesson) => [lesson.code?.trim().toUpperCase() ?? "", lesson])),
    [lessonDetails],
  );

  const courseLessonMap = useMemo(
    () => new Map(courseLessons.map((lesson) => [lesson.code?.trim().toUpperCase() ?? "", lesson])),
    [courseLessons],
  );

  const currentLocation = useMemo(
    () => findLessonLocation(preset.chapters, currentLesson?.code),
    [currentLesson?.code, preset.chapters],
  );

  const filteredSections = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    const chapter = currentLocation.chapter ?? preset.chapters[0] ?? null;
    if (!chapter) {
      return [];
    }

    return chapter.sections
      .map((section) => {
        const lessons = section.lessonCodes
          .map((code) => ({
            detail: lessonDetailMap.get(code.trim().toUpperCase()),
            listItem: courseLessonMap.get(code.trim().toUpperCase()),
          }))
          .filter((entry) => entry.detail || entry.listItem)
          .filter((entry) => {
            if (!keyword) {
              return true;
            }

            const title = (entry.detail?.title ?? entry.listItem?.title ?? "").toLowerCase();
            const code = (entry.detail?.code ?? entry.listItem?.code ?? "").toLowerCase();
            return title.includes(keyword) || code.includes(keyword);
          });

        return { section, lessons };
      })
      .filter((entry) => keyword.length === 0 || entry.lessons.length > 0);
  }, [courseLessonMap, currentLocation.chapter, lessonDetailMap, preset.chapters, search]);

  const flatLessons = useMemo(
    () =>
      preset.chapters.flatMap((chapter) =>
        chapter.sections.flatMap((section) =>
          section.lessonCodes
            .map((code) => ({
              detail: lessonDetailMap.get(code.trim().toUpperCase()),
              listItem: courseLessonMap.get(code.trim().toUpperCase()),
            }))
            .filter((entry) => entry.detail || entry.listItem),
        ),
      ),
    [courseLessonMap, lessonDetailMap, preset.chapters],
  );

  const currentLessonIndex = useMemo(
    () =>
      flatLessons.findIndex(
        (entry) => (entry.detail?.id ?? entry.listItem?.id ?? "") === (currentLesson?.id ?? ""),
      ),
    [currentLesson?.id, flatLessons],
  );

  const nextLessonEntry = currentLessonIndex >= 0 ? flatLessons[currentLessonIndex + 1] : undefined;
  const lessonHasAccess = Boolean(currentLesson?.isPreview || course?.isFree || hasPurchasedAccess);
  const lessonAccessPending = !currentLesson?.isPreview && !course?.isFree && (isAuthLoading || hasPurchasedAccess === null);
  const primaryVideo = currentLesson?.videos[0];
  const primaryText = currentLesson?.texts[0];
  const quizQuestionCount = currentLesson?.quiz?.questions.length ?? 0;
  const shouldShowTextLesson =
    currentLesson?.lessonKind === "text" || (!primaryVideo && Boolean(primaryText));
  const isVideoPlaying = playingLessonId === lessonId;
  const currentLessonProgressPercent = currentLessonProgress?.progressPercent ?? 0;
  const currentLessonLastPositionSeconds = currentLessonProgress?.lastPositionSeconds ?? 0;
  const completedLessonsCount = courseProgressSummary?.completedLessons ?? 0;
  const totalLessonsCount = courseProgressSummary?.totalLessons ?? course?.lessonCount ?? 0;
  const courseProgressPercent = courseProgressSummary?.courseProgressPercent ?? 0;
  const isCurrentLessonCompleted = currentLessonProgress?.status?.toLowerCase() === "completed";
  const discussionCount = useMemo(() => countDiscussionItems(discussionItems), [discussionItems]);
  const currentUserDisplayName = profile?.fullName?.trim() || auth?.fullName?.trim() || "Ban";
  const currentUserInitials = buildInitials(currentUserDisplayName);
  const lockedLessonTitle = lessonAccessPending
    ? "Dang kiem tra quyen hoc..."
    : auth?.userId
      ? "Mua khoa hoc de hoc ngay"
      : "Dang nhap de tiep tuc hoc";

  const lockedLessonActionLabel = lessonAccessPending
    ? "Dang xac minh..."
    : auth?.userId
      ? "Mua ngay"
      : "Dang nhap";

  const handleLockedLessonAction = () => {
    if (lessonAccessPending) {
      return;
    }

    if (!auth?.userId) {
      router.push("/auth");
      return;
    }

    router.push(course?.slug ? `/khoa-hoc/${course.slug}` : "/khoa-hoc");
  };

  const handleMarkCurrentLessonCompleted = () => {
    if (!auth?.userId) {
      showToast("warning", "Bạn cần đăng nhập để lưu tiến độ học tập.");
      return;
    }

    void (async () => {
      const saved = await syncLessonProgress(
        {
          progressPercent: 100,
          status: "completed",
          lastVideoId: primaryVideo?.id ?? currentLessonProgress?.lastVideoId ?? null,
          lastPositionSeconds: primaryVideo?.durationSeconds ?? currentLessonLastPositionSeconds,
          markCompleted: true,
        },
        { silent: false },
      );

      if (saved) {
        showToast("success", "Đã ghi nhận hoàn thành bài học.");
      }
    })();
  };

  const handleDiscussionDraftChange = (discussionId: string, value: string) => {
    setReplyDrafts((current) => ({
      ...current,
      [discussionId]: value,
    }));
  };

  const handleCreateDiscussion = async () => {
    if (!currentLesson?.id) {
      return;
    }

    if (!auth?.userId) {
      showToast("warning", "Ban can dang nhap de gui hoi dap.");
      return;
    }

    const content = newDiscussionContent.trim();
    if (!content) {
      showToast("warning", "Ban chua nhap noi dung hoi dap.");
      return;
    }

    setIsDiscussionSubmitting(true);

    try {
      const payload: CreateLessonDiscussionRequest = {
        userId: auth.userId,
        content,
      };

      const created = await createLessonDiscussion(currentLesson.id, payload);
      setDiscussionItems((current) => [created, ...current]);
      setNewDiscussionContent("");
      showToast("success", "Da gui cau hoi thanh cong.");
    } catch (error) {
      showToast("error", error instanceof Error ? error.message : "Khong the gui hoi dap.");
    } finally {
      setIsDiscussionSubmitting(false);
    }
  };

  const handleCreateReply = async (discussionId: string) => {
    if (!currentLesson?.id) {
      return;
    }

    if (!auth?.userId) {
      showToast("warning", "Ban can dang nhap de gui phan hoi.");
      return;
    }

    const content = replyDrafts[discussionId]?.trim() ?? "";
    if (!content) {
      showToast("warning", "Ban chua nhap noi dung phan hoi.");
      return;
    }

    setReplySubmittingDiscussionId(discussionId);

    try {
      const payload: CreateLessonDiscussionRequest = {
        userId: auth.userId,
        content,
      };

      const reply = await createLessonDiscussionReply(currentLesson.id, discussionId, payload);
      setDiscussionItems((current) => appendDiscussionReply(current, discussionId, reply));
      setReplyDrafts((current) => ({
        ...current,
        [discussionId]: "",
      }));
      setActiveReplyDiscussionId(null);
      showToast("success", "Da gui phan hoi.");
    } catch (error) {
      showToast("error", error instanceof Error ? error.message : "Khong the gui phan hoi.");
    } finally {
      setReplySubmittingDiscussionId(null);
    }
  };

  const handleToggleDiscussionLike = async (discussionId: string, isLikedByCurrentUser: boolean) => {
    if (!currentLesson?.id) {
      return;
    }

    if (!auth?.userId) {
      showToast("warning", "Ban can dang nhap de tha tim.");
      return;
    }

    setLikeLoadingMap((current) => ({
      ...current,
      [discussionId]: true,
    }));

    try {
      const result = isLikedByCurrentUser
        ? await unlikeLessonDiscussion(currentLesson.id, discussionId, auth.userId)
        : await likeLessonDiscussion(currentLesson.id, discussionId, { userId: auth.userId });

      setDiscussionItems((current) =>
        updateDiscussionTree(current, discussionId, (item) => ({
          ...item,
          likeCount: result.likeCount,
          isLikedByCurrentUser: result.isLikedByCurrentUser,
        })),
      );
    } catch (error) {
      showToast("error", error instanceof Error ? error.message : "Khong the cap nhat luot tim.");
    } finally {
      setLikeLoadingMap((current) => ({
        ...current,
        [discussionId]: false,
      }));
    }
  };

  const handleSelectQuizOption = (questionId: string, optionId: string) => {
    setSelectedQuizAnswers((current) => ({
      ...current,
      [questionId]: optionId,
    }));
  };

  const handleSubmitQuiz = async () => {
    if (!currentLesson?.quiz) {
      showToast("warning", "Bai hoc nay chua co quiz de nop bai.");
      return;
    }

    if (!auth?.userId) {
      showToast("warning", "Ban can dang nhap de nop bai quiz.");
      return;
    }

    if (!lessonHasAccess) {
      showToast("warning", "Ban chua co quyen lam quiz cua bai hoc nay.");
      return;
    }

    const answers = Object.entries(selectedQuizAnswers).map(([questionId, selectedOptionId]) => ({
      questionId,
      selectedOptionId,
    }));

    if (answers.length === 0) {
      showToast("warning", "Ban chua chon dap an nao.");
      return;
    }

    setIsQuizSubmitting(true);

    try {
      const result = await submitLessonQuiz(currentLesson.id, { answers });
      setQuizSubmissionResult(result);
      showToast(
        "success",
        `Da nop bai. Ban lam dung ${result.correctCount}/${result.totalQuestions} cau.`,
      );
    } catch (error) {
      showToast("error", error instanceof Error ? error.message : "Khong the nop bai quiz.");
    } finally {
      setIsQuizSubmitting(false);
    }
  };

  const handleVideoMetadataLoaded = (event: SyntheticEvent<HTMLVideoElement>) => {
    const savedSecond = currentLessonLastPositionSeconds;
    if (!savedSecond || savedSecond <= 0 || !primaryVideo?.id || !currentLesson?.id) {
      return;
    }

    const resumeKey = `${currentLesson.id}:${primaryVideo.id}`;
    if (videoResumeKeyRef.current === resumeKey) {
      return;
    }

    const video = event.currentTarget;
    const maxSeekTime = Number.isFinite(video.duration) ? Math.max(0, Math.floor(video.duration) - 2) : savedSecond;
    video.currentTime = Math.min(savedSecond, maxSeekTime);
    videoResumeKeyRef.current = resumeKey;
  };

  const syncVideoPlayback = (video: HTMLVideoElement, options?: { markCompleted?: boolean }) => {
    if (!auth?.userId || !primaryVideo?.id) {
      return;
    }

    const watchedSeconds = Math.max(0, Math.floor(video.currentTime));
    const rawPercent = video.duration > 0 ? (video.currentTime / video.duration) * 100 : currentLessonProgressPercent;
    const cappedPercent = options?.markCompleted ? 100 : Math.min(99, Math.max(rawPercent, currentLessonProgressPercent));

    void syncLessonProgress(
      {
        progressPercent: normalizeProgressPercent(cappedPercent),
        status: options?.markCompleted ? "completed" : "learning",
        lastVideoId: primaryVideo.id,
        lastPositionSeconds: watchedSeconds,
        markCompleted: Boolean(options?.markCompleted),
      },
      { silent: true },
    );
  };

  const handleVideoTimeUpdate = (event: SyntheticEvent<HTMLVideoElement>) => {
    const video = event.currentTarget;
    const watchedSeconds = Math.max(0, Math.floor(video.currentTime));
    if (watchedSeconds <= 0) {
      return;
    }

    if (video.duration > 0 && video.currentTime / video.duration >= 0.9 && !completionSyncedRef.current) {
      completionSyncedRef.current = true;
      lastSyncedSecondRef.current = watchedSeconds;
      syncVideoPlayback(video, { markCompleted: true });
      return;
    }

    if (watchedSeconds - lastSyncedSecondRef.current >= 10) {
      lastSyncedSecondRef.current = watchedSeconds;
      syncVideoPlayback(video);
    }
  };

  useEffect(() => {
    videoResumeKeyRef.current = null;
    lastSyncedSecondRef.current = currentLessonLastPositionSeconds;
    completionSyncedRef.current = isCurrentLessonCompleted;
  }, [currentLesson?.id, currentLessonLastPositionSeconds, isCurrentLessonCompleted, primaryVideo?.id]);

  const renderDiscussionItem = (item: LessonDiscussionItemResponse, depth = 0) => {
    const tone = buildDiscussionTone(item.author.displayName || item.author.email || item.id);
    const initials = buildInitials(item.author.displayName || item.author.email || "GU");
    const isReplyComposerOpen = activeReplyDiscussionId === item.id;
    const replyDraft = replyDrafts[item.id] ?? "";
    const isLikeLoading = Boolean(likeLoadingMap[item.id]);
    const canReply = depth === 0;

    return (
      <article
        key={item.id}
        className={`${depth > 0 ? "ml-7 border-l border-[#ebeff4] pl-5" : "border-b border-[#ebeff4] pb-5"} last:border-b-0 last:pb-0`}
      >
        <div className="flex items-start gap-3">
          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[14px] font-black text-white ${tone}`}>
            {initials}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 className="text-[18px] font-black tracking-[-0.03em] text-[#1a304d]">
                {item.author.displayName}
              </h3>
              {item.isEdited ? (
                <span className="text-[12px] font-medium text-[#94a0af]">Da chinh sua</span>
              ) : null}
            </div>
            <p className="mt-0.5 text-[13px] text-[#56657b]">{formatDiscussionDate(item.createdAt)}</p>
            <p className="mt-4 text-[15px] leading-8 text-[#2a3952]">{item.content}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-[14px] text-[#2fc45a]">
              <button
                type="button"
                onClick={() => handleToggleDiscussionLike(item.id, item.isLikedByCurrentUser)}
                disabled={isLikeLoading}
                className={`inline-flex items-center gap-1 transition ${
                  item.isLikedByCurrentUser ? "font-bold text-[#18a545]" : "hover:text-[#18a545]"
                } disabled:cursor-not-allowed disabled:opacity-60`}
              >
                <HeartIcon /> {item.likeCount}
              </button>
              {canReply ? <span>•</span> : null}
              {canReply ? (
                <button
                  type="button"
                  onClick={() => setActiveReplyDiscussionId((current) => (current === item.id ? null : item.id))}
                  className="font-medium transition hover:text-[#18a545]"
                >
                  {item.replyCount} phan hoi
                </button>
              ) : null}
            </div>

            {canReply && isReplyComposerOpen ? (
              <div className="mt-4 rounded-[16px] border border-[#eef1f4] bg-[#fbfcff] px-3 py-3">
                <textarea
                  value={replyDraft}
                  onChange={(event) => handleDiscussionDraftChange(item.id, event.target.value)}
                  rows={3}
                  placeholder="Nhap phan hoi cua ban"
                  className="w-full resize-none bg-transparent text-[15px] text-[#415063] outline-none placeholder:text-[#94a0af]"
                />
                <div className="mt-3 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveReplyDiscussionId(null)}
                    className="rounded-full px-4 py-2 text-[14px] font-semibold text-[#6d7b90] transition hover:bg-[#f3f4f6]"
                  >
                    Huy
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCreateReply(item.id)}
                    disabled={replySubmittingDiscussionId === item.id}
                    className="rounded-full bg-[#59c95a] px-4 py-2 text-[14px] font-bold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:bg-[#b7d8b4]"
                  >
                    {replySubmittingDiscussionId === item.id ? "Dang gui..." : "Gui phan hoi"}
                  </button>
                </div>
              </div>
            ) : null}

            {item.replies.length > 0 ? (
              <div className="mt-5 space-y-4">
                {item.replies.map((reply) => renderDiscussionItem(reply, depth + 1))}
              </div>
            ) : null}
          </div>
        </div>
      </article>
    );
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#f3f6fe] px-5 py-6">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_520px]">
          <div className="h-[720px] animate-pulse rounded-[28px] bg-white/70" />
          <div className="h-[720px] animate-pulse rounded-[28px] bg-white/70" />
        </div>
      </main>
    );
  }

  if (!course || !currentLesson) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f3f6fe] px-5">
        <div className="max-w-[560px] rounded-[28px] bg-white px-8 py-10 text-center shadow-[0_16px_36px_rgba(15,23,42,0.08)]">
          <h1 className="text-[30px] font-black text-[#16384f]">Khong tim thay bai hoc</h1>
          <p className="mt-3 text-[16px] text-[#6d7b90]">{errorMessage || "Du lieu lesson hien tai chua san sang."}</p>
          <Link
            href={course?.slug ? `/khoa-hoc/${course.slug}` : "/khoa-hoc"}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#45bc4d] px-6 py-3 text-[15px] font-bold text-white transition hover:bg-[#37a23f]"
          >
            Quay lai khoa hoc
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f3f6fe]">
      <section className="px-4 pb-5 pt-4 sm:px-5 lg:px-6">
        <div className="mb-4 flex items-center gap-3 text-[#0c4c4d]">
          <button
            type="button"
            onClick={() => router.push(`/khoa-hoc/${course.slug}`)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-[0_8px_18px_rgba(15,23,42,0.08)] transition hover:-translate-y-0.5"
            aria-label="Quay lai khoa hoc"
          >
            <ChevronIcon />
          </button>
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#57c95a]">{preset.seriesName}</p>
            <h1 className="text-[34px] font-black tracking-[-0.05em] text-[#16384f]">{course.levelCode ?? course.title}</h1>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-[#244167] shadow-[0_8px_18px_rgba(15,23,42,0.06)]">
            Tiến độ khóa học: {courseProgressPercent}% ({completedLessonsCount}/{totalLessonsCount} bài)
          </div>
          {currentLessonProgress ? (
            <div className="inline-flex items-center rounded-full bg-[#eef9e9] px-4 py-2 text-[14px] font-semibold text-[#2d7a25] shadow-[0_8px_18px_rgba(15,23,42,0.04)]">
              {isCurrentLessonCompleted
                ? "Bài hiện tại đã hoàn thành"
                : `Bài hiện tại: ${normalizeProgressPercent(currentLessonProgressPercent)}%`}
            </div>
          ) : null}
        </div>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_520px]">
          <div className="overflow-hidden rounded-[28px] bg-[#eff1fc]">
            <div className="mx-auto max-w-[1160px] px-5 pb-8 pt-10 sm:px-8">
              <div className="flex justify-center">
                <div className="inline-flex rounded-full bg-[#bfeec2] p-1 shadow-[0_10px_24px_rgba(15,23,42,0.08)]">
                  <button
                    type="button"
                    onClick={() => setActiveTab("lesson")}
                    className={`min-w-[155px] rounded-full px-8 py-4 text-[18px] font-semibold transition ${
                      activeTab === "lesson" ? "bg-white text-black shadow-sm" : "text-[#688274]"
                    }`}
                  >
                    Bài học
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("quiz")}
                    className={`min-w-[155px] rounded-full px-8 py-4 text-[18px] font-semibold transition ${
                      activeTab === "quiz" ? "bg-white text-black shadow-sm" : "text-[#688274]"
                    }`}
                  >
                    Bai tap
                  </button>
                </div>
              </div>

              <div className="mt-8 overflow-hidden rounded-[22px] bg-white shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
                {activeTab === "lesson" ? (
                  <div className="p-5 sm:p-7">
                    {shouldShowTextLesson ? (
                      <div className="relative overflow-hidden rounded-[26px] border border-[#e6ebf4] bg-white">
                        <div className={`${lessonHasAccess ? "" : "blur-[2px]"} px-6 py-7 sm:px-9`}>
                          <div className="mb-5 inline-flex rounded-full bg-[#dcfce7] px-4 py-1.5 text-[13px] font-black uppercase tracking-[0.12em] text-[#14803d]">
                            Tai lieu bai hoc
                          </div>
                          <h2 className="text-[34px] font-black tracking-[-0.04em] text-[#16384f]">{primaryText?.title ?? currentLesson.title}</h2>
                          <div className="mt-6 prose max-w-none prose-headings:text-[#16384f] prose-p:leading-8 prose-p:text-[#334155]">
                            {primaryText?.contentHtml ? (
                              <div dangerouslySetInnerHTML={{ __html: primaryText.contentHtml }} />
                            ) : (
                              <p>{primaryText?.contentText ?? "Bài học đang chuẩn bị nội dung tài liệu."}</p>
                            )}
                          </div>
                          {lessonHasAccess && auth?.userId ? (
                            <div className="mt-8 flex flex-col gap-3 rounded-[20px] border border-[#e6ebf4] bg-[#f8fbff] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                              <p className="text-[15px] text-[#516178]">
                                {isCurrentLessonCompleted
                                  ? "Bạn đã hoàn thành bài học này."
                                  : "Đọc xong tài liệu? Hãy đánh dấu hoàn thành để hệ thống cộng tiến độ khóa học."}
                              </p>
                              <button
                                type="button"
                                onClick={handleMarkCurrentLessonCompleted}
                                disabled={isCurrentLessonCompleted}
                                className="inline-flex items-center justify-center rounded-full bg-[#5bcf58] px-5 py-3 text-[14px] font-bold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:bg-[#b6d9b5]"
                              >
                                {isCurrentLessonCompleted ? "Đã hoàn thành" : "Đánh dấu đã học xong"}
                              </button>
                            </div>
                          ) : null}
                        </div>

                        {!lessonHasAccess ? (
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[linear-gradient(180deg,rgba(13,76,77,0.58),rgba(13,76,77,0.78))] px-6 text-center text-white">
                            <div className="inline-flex items-center gap-3 text-[18px] font-black">
                              <LockIcon />
                              {lockedLessonTitle}
                            </div>
                            <button
                              type="button"
                              onClick={handleLockedLessonAction}
                              disabled={lessonAccessPending}
                              className="mt-8 inline-flex items-center justify-center rounded-full bg-[#ff7313] px-10 py-4 text-[19px] font-black uppercase tracking-[0.04em] text-white shadow-[0_18px_28px_rgba(255,115,19,0.3)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                            >
                              {lockedLessonActionLabel}
                            </button>
                          </div>
                        ) : null}
                      </div>
                    ) : (
                      <div className="relative overflow-hidden rounded-[26px] bg-[linear-gradient(135deg,#1d5c59_0%,#1f6a65_28%,#204f58_100%)]">
                        <div className={`relative min-h-[620px] ${lessonHasAccess ? "" : "opacity-70"}`}>
                          {lessonHasAccess && isVideoPlaying && primaryVideo?.videoUrl ? (
                            <div className="relative min-h-[620px] bg-black">
                              <video
                                ref={videoElementRef}
                                key={primaryVideo.videoUrl}
                                controls
                                autoPlay
                                playsInline
                                className="h-[620px] w-full bg-black object-contain"
                                onLoadedMetadata={handleVideoMetadataLoaded}
                                onPlay={(event) => {
                                  if (Math.floor(event.currentTarget.currentTime) > 0) {
                                    lastSyncedSecondRef.current = Math.max(lastSyncedSecondRef.current, Math.floor(event.currentTarget.currentTime));
                                  }
                                  syncVideoPlayback(event.currentTarget);
                                }}
                                onPause={(event) => {
                                  lastSyncedSecondRef.current = Math.max(lastSyncedSecondRef.current, Math.floor(event.currentTarget.currentTime));
                                  syncVideoPlayback(event.currentTarget);
                                }}
                                onEnded={(event) => {
                                  completionSyncedRef.current = true;
                                  lastSyncedSecondRef.current = Math.floor(event.currentTarget.currentTime);
                                  syncVideoPlayback(event.currentTarget, { markCompleted: true });
                                }}
                                onTimeUpdate={handleVideoTimeUpdate}
                              >
                                <source src={primaryVideo.videoUrl} />
                                Trinh duyet khong ho tro phat video.
                              </video>

                              <div className="absolute left-5 top-5 rounded-full bg-black/45 px-4 py-2 text-[13px] font-bold text-white backdrop-blur-sm">
                                {currentLesson.title}
                              </div>

                              <div className="absolute bottom-5 left-5 rounded-full bg-black/45 px-4 py-2 text-[13px] font-bold text-white backdrop-blur-sm">
                                {isCurrentLessonCompleted
                                  ? "Đã hoàn thành bài học"
                                  : `Đã xem tới ${formatPlaybackTime(currentLessonLastPositionSeconds)}`}
                              </div>
                            </div>
                          ) : (
                            <>
                              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.08),transparent_42%)]" />
                              <div className="absolute inset-0 opacity-20">
                                <div className="absolute left-[8%] top-[10%] h-32 w-32 rounded-full border-[18px] border-white/20" />
                                <div className="absolute right-[10%] top-[8%] h-20 w-20 rounded-full border-[12px] border-white/20" />
                                <div className="absolute bottom-[12%] left-[16%] h-40 w-40 rounded-full border-[22px] border-white/10" />
                              </div>

                              <div className="relative flex min-h-[620px] items-center justify-center px-8 py-14">
                                <div className="w-full max-w-[980px] rounded-[28px] bg-white/8 p-6 backdrop-blur-[1px]">
                                  <div className="flex items-center justify-center">
                                    <div className="rounded-full bg-[#5abf53] px-8 py-3 text-[20px] font-black uppercase tracking-[0.08em] text-[#16384f] shadow-[0_10px_20px_rgba(90,191,83,0.2)]">
                                      {currentLocation.chapter?.title ?? "Chuong 1"}
                                    </div>
                                  </div>

                                  <div className="mt-12 text-center text-white">
                                    <p className="text-[18px] font-bold uppercase tracking-[0.16em] text-white/80">{currentLesson.code ?? "Lesson"}</p>
                                    <h2 className="mt-4 text-[78px] font-black uppercase leading-[0.88] tracking-[-0.08em]">
                                      {currentLesson.title}
                                    </h2>
                                  </div>

                                  <div className="mt-10 flex justify-center">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (!lessonHasAccess) {
                                          handleLockedLessonAction();
                                          return;
                                        }

                                        if (!primaryVideo?.videoUrl) {
                                          showToast("warning", "Lesson nay chua co duong dan video.");
                                          return;
                                        }

                                        setPlayingLessonId(lessonId);
                                      }}
                                      className="inline-flex h-16 w-28 items-center justify-center rounded-[18px] border border-white/60 bg-white/20 backdrop-blur-sm transition hover:bg-white/28"
                                    >
                                      <PlayIcon />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </>
                          )}

                          {!lessonHasAccess ? (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[linear-gradient(180deg,rgba(13,76,77,0.28),rgba(13,76,77,0.62))] px-6 text-center text-white">
                              <div className="inline-flex items-center gap-3 text-[20px] font-black">
                                <LockIcon />
                                {lockedLessonTitle}
                              </div>
                              <button
                                type="button"
                                onClick={handleLockedLessonAction}
                                disabled={lessonAccessPending}
                                className="mt-8 inline-flex items-center justify-center rounded-full bg-[#ff7313] px-10 py-4 text-[19px] font-black uppercase tracking-[0.04em] text-white shadow-[0_18px_28px_rgba(255,115,19,0.3)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                              >
                                {lockedLessonActionLabel}
                              </button>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="px-5 py-6 sm:px-7 sm:py-8">
                    <div className="rounded-[24px] border border-[#e6ebf4] bg-[#fffdf6] px-5 py-5 shadow-[0_16px_30px_rgba(15,23,42,0.06)]">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-[13px] font-black uppercase tracking-[0.16em] text-[#ff8a00]">Quiz</p>
                          <h2 className="mt-2 text-[30px] font-black tracking-[-0.04em] text-[#16384f]">
                            {currentLesson.quiz?.title ?? "Bai tap on tap"}
                          </h2>
                          <p className="mt-2 text-[15px] text-[#66758d]">
                            {currentLesson.quiz
                              ? `${quizQuestionCount} cau hoi • Passing score ${currentLesson.quiz.passingScore}%`
                              : "Bài học này chưa có quiz. Bạn có thể dùng khung này cho bài tập sau."}
                          </p>
                        </div>

                        <div className="flex h-16 w-16 items-center justify-center rounded-full border-[5px] border-[#f1ede4] text-[16px] font-black text-[#49566a]">
                          {normalizeProgressPercent(currentLessonProgressPercent)}%
                        </div>
                      </div>

                      <div className="mt-6 space-y-4">
                        {currentLesson.quiz?.questions.length ? (
                          currentLesson.quiz.questions.map((question, index) => (
                            <div key={question.id} className="rounded-[20px] border border-[#ecf1f5] bg-white px-4 py-4">
                              <p className="text-[13px] font-black uppercase tracking-[0.14em] text-[#57c95a]">Cau {index + 1}</p>
                              <p className="mt-2 text-[18px] font-bold text-[#16384f]">{question.questionText}</p>
                              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                {question.options.map((option) => {
                                  const isSelected = selectedQuizAnswers[question.id] === option.id;

                                  return (
                                    <button
                                      key={option.id}
                                      type="button"
                                      onClick={() => handleSelectQuizOption(question.id, option.id)}
                                      className={`rounded-[16px] border px-4 py-3 text-left text-[15px] font-medium transition ${
                                        isSelected
                                          ? "border-[#59c95a] bg-[#effced] text-[#16384f] shadow-[0_10px_20px_rgba(89,201,90,0.12)]"
                                          : "border-[#e6ebf4] bg-[#fbfcff] text-[#334155] hover:border-[#cfe4cf] hover:bg-white"
                                      }`}
                                    >
                                      <span className="font-black text-[#16384f]">{option.optionLabel ?? "A"}.</span> {option.optionText}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="rounded-[20px] border border-dashed border-[#d9e0e8] bg-white px-5 py-8 text-center text-[15px] text-[#6d7b90]">
                            Chua co du lieu quiz cho lesson nay.
                          </div>
                        )}
                      </div>

                      {currentLesson.quiz?.questions.length ? (
                        <div className="mt-6 rounded-[20px] border border-[#e6ebf4] bg-white px-5 py-4">
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-[15px] text-[#516178]">
                              Da chon {Object.keys(selectedQuizAnswers).length}/{quizQuestionCount} cau.
                            </p>
                            <button
                              type="button"
                              onClick={handleSubmitQuiz}
                              disabled={!lessonHasAccess || !auth?.userId || isQuizSubmitting}
                              className="inline-flex items-center justify-center rounded-full bg-[#59c95a] px-5 py-3 text-[14px] font-bold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:bg-[#b7d8b4]"
                            >
                              {isQuizSubmitting ? "Dang nop bai..." : "Nop bai"}
                            </button>
                          </div>
                        </div>
                      ) : null}

                      {quizSubmissionResult ? (
                        <div className="mt-6 rounded-[20px] border border-[#dcebdc] bg-[#fafffa] px-5 py-5 shadow-[0_14px_28px_rgba(89,201,90,0.08)]">
                          <div className="flex flex-col gap-3 border-b border-[#e6f1e6] pb-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <p className="text-[13px] font-black uppercase tracking-[0.14em] text-[#59c95a]">Ket qua nop bai</p>
                              <h3 className="mt-2 text-[24px] font-black tracking-[-0.03em] text-[#16384f]">
                                {quizSubmissionResult.passed ? "Ban da dat quiz nay" : "Ban chua dat quiz nay"}
                              </h3>
                            </div>
                            <div className="rounded-full bg-white px-5 py-3 text-center shadow-[0_10px_22px_rgba(15,23,42,0.06)]">
                              <p className="text-[13px] text-[#6a788d]">Diem</p>
                              <p className="text-[24px] font-black text-[#16384f]">
                                {quizSubmissionResult.score}% ({quizSubmissionResult.correctCount}/{quizSubmissionResult.totalQuestions})
                              </p>
                            </div>
                          </div>

                          <div className="mt-5 space-y-4">
                            {currentLesson.quiz?.questions.map((question, index) => {
                              const result = quizSubmissionResult.questionResults.find((item) => item.questionId === question.id);
                              const selectedOption = question.options.find((option) => option.id === result?.selectedOptionId);
                              const correctOption = question.options.find((option) => option.id === result?.correctOptionId);

                              return (
                                <div key={question.id} className="rounded-[18px] border border-[#e6ebf4] bg-white px-4 py-4">
                                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                    <div>
                                      <p className="text-[13px] font-black uppercase tracking-[0.14em] text-[#57c95a]">Cau {index + 1}</p>
                                      <p className="mt-2 text-[17px] font-bold text-[#16384f]">{question.questionText}</p>
                                    </div>
                                    <span
                                      className={`inline-flex items-center rounded-full px-3 py-1 text-[13px] font-bold ${
                                        result?.isCorrect
                                          ? "bg-[#ecfced] text-[#1c8f3b]"
                                          : "bg-[#fff1f1] text-[#d14b4b]"
                                      }`}
                                    >
                                      {result?.isCorrect ? "Dung" : "Sai"}
                                    </span>
                                  </div>

                                  <div className="mt-4 space-y-2 text-[15px] text-[#334155]">
                                    <p>
                                      <span className="font-bold text-[#16384f]">Ban chon:</span>{" "}
                                      {selectedOption
                                        ? `${selectedOption.optionLabel ?? ""}. ${selectedOption.optionText}`
                                        : "Chua chon dap an"}
                                    </p>
                                    <p>
                                      <span className="font-bold text-[#16384f]">Dap an dung:</span>{" "}
                                      {correctOption
                                        ? `${correctOption.optionLabel ?? ""}. ${correctOption.optionText}`
                                        : "Chua co du lieu"}
                                    </p>
                                    {result?.explanationText ? (
                                      <p>
                                        <span className="font-bold text-[#16384f]">Giai thich:</span> {result.explanationText}
                                      </p>
                                    ) : null}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ) : null}

                      {lessonHasAccess && auth?.userId ? (
                        <div className="mt-6 flex flex-col gap-3 rounded-[20px] border border-[#f2ead8] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                          <p className="text-[15px] text-[#516178]">
                            {isCurrentLessonCompleted
                              ? "Quiz lesson này đã được ghi nhận hoàn thành."
                              : "Sau khi học xong, bạn có thể tự đánh dấu hoàn thành để hệ thống cộng tiến độ khóa học."}
                          </p>
                          <button
                            type="button"
                            onClick={handleMarkCurrentLessonCompleted}
                            disabled={isCurrentLessonCompleted}
                            className="inline-flex items-center justify-center rounded-full bg-[#ff8a00] px-5 py-3 text-[14px] font-bold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:bg-[#f1c27f]"
                          >
                            {isCurrentLessonCompleted ? "Đã hoàn thành" : "Đánh dấu hoàn thành"}
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <aside className="overflow-hidden rounded-[28px] bg-white shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
            <div className="flex h-full flex-col">
              <div className="border-b border-[#edf1f5] px-4 pb-4 pt-5">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSidebarCollapsed((current) => !current)}
                    className="inline-flex h-12 min-w-[102px] items-center justify-center gap-2 rounded-full bg-[#f3f4f6] px-4 text-[15px] font-semibold text-[#415063]"
                  >
                    <ChevronIcon open={sidebarCollapsed} />
                    {!sidebarCollapsed ? "An" : ""}
                  </button>

                  {!sidebarCollapsed && sidebarView === "lessons" ? (
                    <div className="flex flex-1 items-center gap-3 rounded-full bg-[#f7f7f7] px-4 py-3">
                      <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Tim kiem bai hoc voi tu khoa bat ki"
                        className="min-w-0 flex-1 bg-transparent text-[15px] text-[#415063] outline-none placeholder:text-[#7a8798]"
                      />
                      <SearchIcon />
                    </div>
                  ) : null}
                </div>
              </div>

              {!sidebarCollapsed ? (
                sidebarView === "lessons" ? (
                <div className="flex-1 overflow-y-auto px-5 pb-6 pt-4">
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-[20px] font-black tracking-[-0.03em] text-[#0f4460]">{currentLocation.chapter?.title ?? "Chuong 1"}</h2>
                    </div>

                    {filteredSections.map(({ section, lessons }, sectionIndex) => {
                      const isOpen =
                        openSections[section.id] ??
                        (section.id === currentLocation.section?.id || sectionIndex === 0);

                      return (
                        <div key={section.id}>
                          <button
                            type="button"
                            onClick={() => setOpenSections((current) => ({ ...current, [section.id]: !isOpen }))}
                            className="flex w-full items-center gap-4 text-left"
                          >
                            <h3 className="text-[17px] font-black tracking-[-0.03em] text-[#0f4460]">{section.title}</h3>
                            <span className="h-px flex-1 bg-[#d7dde6]" />
                            <ChevronIcon open={isOpen} />
                          </button>

                          {isOpen ? (
                            <div className="mt-4 space-y-3 border-l border-[#e7ebf1] pl-3">
                              {lessons.map((entry, lessonIndex) => {
                                const lesson = entry.detail;
                                const listItem = entry.listItem;
                                const lessonProgress = lessonProgressMap.get(lesson?.id ?? listItem?.id ?? "");
                                const title = lesson?.title ?? listItem?.title ?? "Bài học";
                                const isCurrent = (lesson?.id ?? listItem?.id ?? "") === currentLesson.id;
                                const videoCount = lesson?.videos.length ?? 0;
                                const textCount = lesson?.texts.length ?? 0;
                                const hasQuiz = Boolean(lesson?.quiz);
                                const durationLabel = formatMinutesFromSeconds(lesson?.videos[0]?.durationSeconds);

                                return (
                                  <button
                                    key={lesson?.id ?? listItem?.id ?? `${section.id}-${lessonIndex}`}
                                    type="button"
                                    onClick={() => router.push(`/bai-hoc/${lesson?.id ?? listItem?.id ?? ""}`)}
                                    className={`flex w-full items-start gap-3 rounded-[20px] border px-3 py-3 text-left transition ${
                                      isCurrent
                                        ? "border-[#e8e3bf] bg-[#fffbea] shadow-[0_10px_24px_rgba(15,23,42,0.06)]"
                                        : "border-transparent bg-white hover:border-[#dce6dc] hover:bg-[#fbfdfb]"
                                    }`}
                                  >
                                    <div className={`relative h-[82px] w-[114px] shrink-0 overflow-hidden rounded-[18px] bg-gradient-to-br ${buildLessonCardTone(lessonIndex)}`}>
                                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.6),transparent_34%)]" />
                                      <div className="relative flex h-full items-center justify-center px-3 text-center text-[#0f5252]">
                                        <span className="text-[14px] font-black uppercase leading-tight">{lesson?.code ?? "Lesson"}</span>
                                      </div>
                                    </div>

                                    <div className="min-w-0 flex-1">
                                      <div className="flex items-start justify-between gap-3">
                                        <h4 className="line-clamp-2 text-[18px] font-black tracking-[-0.03em] text-[#162f4d]">
                                          {title}
                                          {isCurrent ? <span className="ml-1 text-[#ff8a00]">✦</span> : null}
                                        </h4>
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[4px] border-[#f0efeb] text-[13px] font-black text-[#5f6d81]">
                                          {normalizeProgressPercent(lessonProgress?.progressPercent ?? 0)}%
                                        </div>
                                      </div>

                                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-[#1f2f49]">
                                        {videoCount > 0 ? (
                                          <span className="inline-flex items-center gap-1.5"><VideoIcon /> Video</span>
                                        ) : null}
                                        {hasQuiz ? (
                                          <span className="inline-flex items-center gap-1.5"><QuizIcon /> Bai tap</span>
                                        ) : null}
                                        {textCount > 0 ? (
                                          <span className="inline-flex items-center gap-1.5"><TextIcon /> Tai lieu</span>
                                        ) : null}
                                        <span className="inline-flex items-center gap-1.5"><ClockIcon /> {durationLabel}</span>
                                      </div>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
                ) : (
                <div className="flex-1 overflow-y-auto px-5 pb-4 pt-5">
                  {isDiscussionLoading ? (
                    <div className="space-y-4">
                      {Array.from({ length: 3 }).map((_, index) => (
                        <div key={`discussion-skeleton-${index}`} className="animate-pulse rounded-[20px] border border-[#eef1f4] bg-white px-4 py-5">
                          <div className="flex items-start gap-3">
                            <div className="h-12 w-12 rounded-full bg-[#edf2f7]" />
                            <div className="flex-1 space-y-3">
                              <div className="h-4 w-40 rounded bg-[#edf2f7]" />
                              <div className="h-3 w-28 rounded bg-[#f1f5f9]" />
                              <div className="h-3 w-full rounded bg-[#f1f5f9]" />
                              <div className="h-3 w-5/6 rounded bg-[#f1f5f9]" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : discussionErrorMessage ? (
                    <div className="rounded-[20px] border border-[#ffe2e2] bg-[#fff7f7] px-4 py-5 text-[14px] text-[#c24141]">
                      {discussionErrorMessage}
                    </div>
                  ) : discussionItems.length > 0 ? (
                    <div className="space-y-5">
                      {discussionItems.map((item) => renderDiscussionItem(item))}
                    </div>
                  ) : (
                    <div className="rounded-[20px] border border-dashed border-[#d9e0e8] bg-white px-5 py-8 text-center text-[15px] text-[#6d7b90]">
                      Chua co hoi dap nao cho bai hoc nay. Hay dat cau hoi dau tien.
                    </div>
                  )}
                </div>
                )
              ) : (
                <div className="flex flex-1 items-center justify-center px-3 text-center text-[13px] font-bold text-[#6d7b90]">
                  Sidebar
                </div>
              )}

              {!sidebarCollapsed ? (
                <div className="border-t border-[#edf1f5] bg-[#fbfbfb] px-4 py-5">
                  {sidebarView === "discussion" ? (
                    <div className="mb-4 flex items-center gap-3 rounded-[14px] border border-[#eef1f4] bg-white px-3 py-3 shadow-[0_8px_18px_rgba(15,23,42,0.04)]">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_top,#daf7cf,#a2e082)] text-[12px] font-black text-[#0f4c4d]">
                        {currentUserInitials}
                      </div>
                      <textarea
                        value={newDiscussionContent}
                        onChange={(event) => setNewDiscussionContent(event.target.value)}
                        rows={2}
                        placeholder={auth?.userId ? "Nhap cau hoi cua ban o day" : "Dang nhap de gui hoi dap"}
                        className="min-w-0 flex-1 resize-none bg-transparent text-[15px] text-[#415063] outline-none placeholder:text-[#94a0af]"
                      />
                      <button
                        type="button"
                        onClick={() => showToast("warning", "Tinh nang gui sticker chua duoc ho tro.")}
                        className="text-[#98a3b2] transition hover:text-[#59c95a]"
                        aria-label="Gui sticker"
                      >
                        <StickerIcon />
                      </button>
                      <button
                        type="button"
                        onClick={handleCreateDiscussion}
                        disabled={isDiscussionSubmitting}
                        className="text-[#98a3b2] transition hover:text-[#59c95a] disabled:cursor-not-allowed disabled:opacity-60"
                        aria-label="Gui binh luan"
                      >
                        <SendIcon />
                      </button>
                    </div>
                  ) : null}

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSidebarView("lessons")}
                        aria-pressed={sidebarView === "lessons"}
                        className={`inline-flex h-14 w-14 items-center justify-center rounded-full transition ${
                          sidebarView === "lessons" ? "bg-[#d8f7dc]" : "bg-white shadow-[0_8px_18px_rgba(15,23,42,0.06)]"
                        }`}
                        aria-label="Menu bai hoc"
                      >
                        <MenuIcon />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSidebarView("discussion")}
                        aria-pressed={sidebarView === "discussion"}
                        className={`relative inline-flex h-14 w-14 items-center justify-center rounded-full transition ${
                          sidebarView === "discussion" ? "bg-[#d8f7dc]" : "bg-white shadow-[0_8px_18px_rgba(15,23,42,0.06)]"
                        }`}
                        aria-label="Thao luan"
                      >
                        <ChatIcon />
                        <span className="absolute right-1 top-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#dfe3e8] px-1 text-[11px] font-black text-[#6d7b90]">
                          {discussionCount}
                        </span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const nextLessonId = nextLessonEntry?.detail?.id ?? nextLessonEntry?.listItem?.id;
                        if (!nextLessonId) {
                          showToast("warning", "Ban dang o bai cuoi cua chuong hien tai.");
                          return;
                        }

                        router.push(`/bai-hoc/${nextLessonId}`);
                      }}
                      className="inline-flex min-w-[240px] items-center justify-center rounded-full border-2 border-[#54cf56] bg-white px-8 py-4 text-[16px] font-semibold text-[#45b74b] transition hover:bg-[#f7fff7]"
                    >
                      {nextLessonEntry ? "Bai tiep theo >>" : "Hoan tat chuong"}
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

