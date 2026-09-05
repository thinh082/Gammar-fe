"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { getCourses, getProductCategories, type CourseListItemResponse, type ProductCategoryResponse } from "@/lib/api";
import { showToast } from "@/shared/lib/toast-events";

type CategoryVisual = {
  label?: string;
  icon: ReactNode;
};

const categoryVisuals: Record<string, CategoryVisual> = {
  "mien-phi": { icon: <BookmarkIcon /> },
  free: { icon: <BookmarkIcon /> },
  jlpt: { icon: <LaptopIcon /> },
  kaiwa: { icon: <ChatIcon /> },
  sach: { icon: <BooksIcon /> },
  book: { icon: <BooksIcon /> },
};

const moneyFormatter = new Intl.NumberFormat("vi-VN");

function BookmarkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M7 4.75h10a1.75 1.75 0 011.75 1.75V20l-6.75-4-6.75 4V6.5A1.75 1.75 0 017 4.75z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.75 8.5h6.5" strokeLinecap="round" />
    </svg>
  );
}

function LaptopIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="5" y="5.5" width="14" height="9" rx="1.8" />
      <path d="M3.75 18.5h16.5" strokeLinecap="round" />
      <path d="M10 8.75h4" strokeLinecap="round" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M8.25 17.75H6l-2 1.5V7.75A2.75 2.75 0 016.75 5h7.5A2.75 2.75 0 0117 7.75v5.5A2.75 2.75 0 0114.25 16h-3.5l-2.5 1.75z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14.5 9.5h2.75A2.75 2.75 0 0120 12.25v6l-1.75-1.25H15.5A2.5 2.5 0 0113 14.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BooksIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4.75 6.5A1.75 1.75 0 016.5 4.75h2.25v14.5H6.5a1.75 1.75 0 01-1.75-1.75V6.5z" />
      <path d="M9 4.75h4v14.5H9z" />
      <path d="M13.25 4.75h3.25A1.75 1.75 0 0118.25 6.5v11a1.75 1.75 0 01-1.75 1.75h-3.25z" />
    </svg>
  );
}

function SparkBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#ff8a00]" fill="currentColor" aria-hidden="true">
      <path d="M12 3.75l1.95 4.93 4.8 1.12-3.67 3.13.5 5.02L12 15.7l-3.58 2.25.5-5.02L5.25 9.8l4.8-1.12L12 3.75z" />
    </svg>
  );
}

function ArrowButtonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M8 6.75L14 12l-6 5.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function normalizeCode(value: string) {
  return value.trim().toLowerCase();
}

function formatPrice(value: number, isFree: boolean) {
  if (isFree || value <= 0) {
    return "Miễn phí";
  }

  return `${moneyFormatter.format(value)}đ`;
}

function buildSectionTitle(category?: ProductCategoryResponse | null) {
  if (!category) {
    return "Khóa lẻ luyện thi";
  }

  const normalizedCode = normalizeCode(category.code);
  if (normalizedCode === "jlpt") {
    return "Khóa lẻ luyện thi";
  }

  if (normalizedCode === "mien-phi" || normalizedCode === "free") {
    return "Khóa học miễn phí";
  }

  return `Khóa học ${category.name}`;
}

function buildFallbackVisual(course: CourseListItemResponse) {
  const level = course.levelCode?.trim() || course.code.trim() || "JLPT";

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[18px] bg-[linear-gradient(135deg,#f6d0b4_0%,#b5ffb7_28%,#84ff96_58%,#d8ffd0_100%)]">
      <div className="absolute inset-0 opacity-60">
        <div className="absolute -left-8 top-6 h-44 w-44 rounded-full border-[18px] border-white/28" />
        <div className="absolute left-12 top-0 h-48 w-48 rounded-full border-[14px] border-white/28" />
        <div className="absolute right-4 top-3 h-20 w-20 rounded-[24px] border-[10px] border-white/25" />
      </div>

      <div className="relative flex h-full flex-col justify-between p-4">
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.08em] text-[#27485a] shadow-sm">
            JLPT Online
          </span>

          {course.isHot ? (
            <span className="inline-flex h-5 w-3.5 rounded-b-full bg-[#ff6534]" />
          ) : null}
        </div>

        <div className="pb-1 text-[#0f354b]">
          <div className="flex items-center gap-1 text-[18px] font-black uppercase tracking-tight">
            <span>New</span>
            <SparkBadgeIcon />
          </div>
          <div className="mt-1 text-[68px] font-black leading-none tracking-[-0.06em]">{level}</div>
        </div>
      </div>
    </div>
  );
}

function accentText(text: string | null | undefined): string {
  if (!text) return "";
  let result = text;

  const replacements: [RegExp, string][] = [
    [/Khoa JLPT N5/gi, "Khóa JLPT N5"],
    [/Khoa JLPT N4/gi, "Khóa JLPT N4"],
    [/Khoa JLPT N3/gi, "Khóa JLPT N3"],
    [/Khoa JLPT N2/gi, "Khóa JLPT N2"],
    [/Khoa JLPT N1/gi, "Khóa JLPT N1"],
    [/Khoa cung cap kien thuc nen tang N5\./gi, "Khóa cung cấp kiến thức nền tảng N5."],
    [/Khoa cung co ngu phap va tu vung trinh do N4\./gi, "Khóa củng cố ngữ pháp và từ vựng trình độ N4."],
    [/Khoa trung cap giup nguoi hoc chuyen sang trinh do N3\./gi, "Khóa trung cấp giúp người học chuyển sang trình độ N3."],
    [/Khoa luyen thi JLPT N2 theo tung dang bai\./gi, "Khóa luyện thi JLPT N2 theo từng dạng bài."],
    [/Khoa luyen thi chuyen sau cho muc tieu N1\./gi, "Khóa luyện thi chuyên sâu cho mục tiêu N1."],
    [/Luyen Thi JLPT/gi, "Luyện Thi JLPT"],
    [/Mien Phi/gi, "Miễn Phí"],
    [/Giao Tiep Kaiwa/gi, "Giao Tiếp Kaiwa"],
    [/Sach & Giao Trinh/gi, "Sách & Giáo Trình"],
    [/Danh muc cac khoa hoc luyen thi JLPT\./gi, "Danh mục các khóa học luyện thi JLPT."],
    [/Danh muc mien phi\./gi, "Danh mục khóa học miễn phí."],
  ];

  for (const [pattern, replacement] of replacements) {
    result = result.replace(pattern, replacement);
  }

  return result;
}

function CourseCard({ course }: { course: CourseListItemResponse }) {
  const router = useRouter();

  const handleBuyNow = () => {
    router.push(`/khoa-hoc/${course.slug}`);
  };

  const title = accentText(course.title);
  const shortDescription = accentText(course.shortDescription);

  return (
    <article className="group overflow-hidden rounded-[14px] border border-[#dde4ea] bg-white shadow-[0_8px_20px_rgba(15,23,42,0.08)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(15,23,42,0.12)]">
      <div className="relative aspect-[1.26/1] overflow-hidden border-b border-[#edf1f4] bg-[#f3fbf3] p-1.5">
        {course.thumbnailUrl ? (
          <div
            role="img"
            aria-label={title}
            className="h-full w-full rounded-[18px] bg-cover bg-center"
            style={{ backgroundImage: `url(${course.thumbnailUrl})` }}
          />
        ) : (
          buildFallbackVisual(course)
        )}
      </div>

      <div className="flex min-h-[228px] flex-col px-3.5 pb-3.5 pt-3.5">
        <div className="flex items-start gap-2">
          <h3 className="line-clamp-2 flex-1 text-[17px] font-extrabold tracking-tight text-[#243757]">{title}</h3>
          {course.isHot ? (
            <span className="mt-1 inline-flex items-center rounded-full bg-[#ff3f33] px-2 py-0.5 text-[11px] font-black uppercase text-white">
              Hot
            </span>
          ) : null}
        </div>

        <div className="mt-3 space-y-1 text-[13px] text-[#42526b]">
          <p>{course.durationMonths ? `Thời hạn ${course.durationMonths} tháng` : "Khóa học online"}</p>
          <p>Mã số {course.code}</p>
        </div>

        <div className="mt-4">
          {course.originalPrice && course.originalPrice > course.price ? (
            <p className="text-[12px] text-[#9aa4b2] line-through">{formatPrice(course.originalPrice, false)}</p>
          ) : (
            <div className="h-[16px]" />
          )}

          <p className="mt-1 text-[23px] font-black tracking-tight text-[#1d3353]">{formatPrice(course.price, course.isFree)}</p>
        </div>

        <p className="mt-2.5 min-h-[30px] text-[11px] leading-4 text-[#f17e7e]">
          {shortDescription || "Giá có thể thay đổi theo chương trình ưu đãi hiện tại."}
        </p>

        <div className="mt-auto pt-3">
          <button
            type="button"
            onClick={handleBuyNow}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#8cdc58] px-4 py-2 text-[14px] font-extrabold text-white transition hover:bg-[#74c544]"
          >
            Mua ngay
          </button>

          <Link
            href={`/khoa-hoc/${course.slug}`}
            className="mt-1.5 inline-flex w-full items-center justify-center gap-1 text-[12px] font-medium text-[#79879a] transition hover:text-[#3a4f6a]"
          >
            <span>{">>"} Xem chi tiết</span>
            <ArrowButtonIcon />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function CourseCatalogView() {
  const [categories, setCategories] = useState<ProductCategoryResponse[]>([]);
  const [activeCategoryCode, setActiveCategoryCode] = useState<string>("");
  const [courses, setCourses] = useState<CourseListItemResponse[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [isLoadingCourses, setIsLoadingCourses] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    let cancelled = false;

    async function loadCategories() {
      setIsLoadingCategories(true);
      setErrorMessage("");

      try {
        const categoryItems = await getProductCategories();
        if (cancelled) {
          return;
        }

        setCategories(categoryItems);

        if (categoryItems.length > 0) {
          const preferredCategory =
            categoryItems.find((item) => normalizeCode(item.code) === "jlpt") ??
            categoryItems[0];

          setActiveCategoryCode(preferredCategory.code);
        }
      } catch (error) {
        if (cancelled) {
          return;
        }

        const message = error instanceof Error ? error.message : "Không thể tải danh mục khóa học.";
        setErrorMessage(message);
        showToast("error", message);
      } finally {
        if (!cancelled) {
          setIsLoadingCategories(false);
        }
      }
    }

    void loadCategories();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!activeCategoryCode) {
      return;
    }

    let cancelled = false;

    async function loadCourses() {
      setIsLoadingCourses(true);
      setErrorMessage("");

      try {
        const courseItems = await getCourses({ categoryCode: activeCategoryCode });
        if (cancelled) {
          return;
        }

        const sortedCourses = [...courseItems].sort((left, right) => {
          if (left.sortOrder !== right.sortOrder) {
            return left.sortOrder - right.sortOrder;
          }

          return left.title.localeCompare(right.title, "vi");
        });

        setCourses(sortedCourses);
      } catch (error) {
        if (cancelled) {
          return;
        }

        const message = error instanceof Error ? error.message : "Không thể tải danh sách khóa học.";
        setErrorMessage(message);
        showToast("error", message);
      } finally {
        if (!cancelled) {
          setIsLoadingCourses(false);
        }
      }
    }

    void loadCourses();

    return () => {
      cancelled = true;
    };
  }, [activeCategoryCode]);

  const activeCategory = useMemo(
    () => categories.find((item) => item.code === activeCategoryCode) ?? null,
    [activeCategoryCode, categories],
  );

  const sectionTitle = useMemo(() => buildSectionTitle(activeCategory), [activeCategory]);

  return (
    <main className="min-h-[calc(100svh-76px)] bg-white">
      <section className="mx-auto max-w-[1280px] px-4 pb-14 pt-6 sm:px-6 sm:pt-9 lg:px-8 lg:pb-18">
        <div className="rounded-[24px] bg-white">
          <div className="flex items-start gap-4">
            <span className="mt-1 block h-10 w-1 rounded-full bg-[#87d74f] sm:h-14" />
            <div>
              <p className="text-[12px] font-black uppercase tracking-[0.18em] text-[#87d74f]">Danh mục</p>
              <h1 className="mt-1 text-[28px] font-black tracking-tight text-[#2f415c] sm:text-[42px]">
                Danh mục sản phẩm
              </h1>
            </div>
          </div>

          <div className="mt-8">
            {isLoadingCategories ? (
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={`category-skeleton-${index}`} className="h-[78px] animate-pulse rounded-[18px] bg-[#f2f6f8]" />
                ))}
              </div>
            ) : categories.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {categories.map((category) => {
                  const normalizedCode = normalizeCode(category.code);
                  const visual = categoryVisuals[normalizedCode] ?? { icon: <LaptopIcon /> };
                  const isActive = category.code === activeCategoryCode;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setActiveCategoryCode(category.code)}
                      className={`flex items-center gap-3 rounded-[18px] border px-5 py-4 text-left transition ${
                        isActive
                          ? "border-[#8dd855] bg-white shadow-[0_10px_22px_rgba(141,216,85,0.16)]"
                          : "border-transparent bg-white hover:border-[#d7e6d2] hover:bg-[#fcfffb]"
                      }`}
                    >
                      <span className={`${isActive ? "text-[#232b3c]" : "text-[#232b3c]"}`}>{visual.icon}</span>
                      <span className={`text-[17px] ${isActive ? "font-black text-[#1f2f48]" : "font-medium text-[#22385d]"}`}>
                        {visual.label ?? accentText(category.name)}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-[24px] border border-dashed border-[#d8dee8] bg-[#fbfcfd] px-6 py-8 text-[16px] text-[#68778f]">
                Chưa có danh mục khóa học để hiển thị.
              </div>
            )}
          </div>

          <div className="mt-10 border-t border-[#d9dde5] pt-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-[26px] font-black tracking-tight text-[#2f415c] sm:text-[36px]">{sectionTitle}</h2>
                <p className="mt-1.5 text-[14px] text-[#8090a6]">
                  {activeCategory ? `Đang xem danh mục ${accentText(activeCategory.name)}.` : "Khám phá các khóa học mới nhất."}
                </p>
              </div>

              {isLoadingCourses ? (
                <span className="text-[14px] font-semibold text-[#87b45d]">Đang tải khóa học...</span>
              ) : (
                <span className="text-[14px] font-semibold text-[#7a8799]">{courses.length} khóa học</span>
              )}
            </div>

            {errorMessage && !isLoadingCourses && !isLoadingCategories ? (
              <div className="mt-6 rounded-[20px] border border-[#ffd7d7] bg-[#fff6f6] px-5 py-4 text-[14px] text-[#b55252]">
                {errorMessage}
              </div>
            ) : null}

            <div className="mt-8">
              {isLoadingCourses ? (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div key={`course-skeleton-${index}`} className="overflow-hidden rounded-[16px] border border-[#eef2f5] bg-white">
                      <div className="aspect-[1.26/1] animate-pulse bg-[#edf2f5]" />
                      <div className="space-y-3 px-4 py-4">
                        <div className="h-6 w-3/4 animate-pulse rounded bg-[#edf2f5]" />
                        <div className="h-4 w-1/2 animate-pulse rounded bg-[#edf2f5]" />
                        <div className="h-4 w-1/3 animate-pulse rounded bg-[#edf2f5]" />
                        <div className="h-10 animate-pulse rounded-full bg-[#edf2f5]" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : courses.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  {courses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              ) : (
                <div className="rounded-[24px] border border-dashed border-[#d8dee8] bg-[#fbfcfd] px-6 py-10 text-center text-[16px] text-[#68778f]">
                  Chưa có khóa học trong danh mục này.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
