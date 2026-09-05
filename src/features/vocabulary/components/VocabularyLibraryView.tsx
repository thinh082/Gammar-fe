"use client";

import Image from "next/image";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import {
  addFavoriteVocabulary,
  getFavoriteVocabularies,
  getVocabularies,
  removeFavoriteVocabulary,
  type VocabularyResponse,
} from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { showToast } from "@/shared/lib/toast-events";
import magnifierMascot from "../../../../assets/kinhlup.png";

type VocabularyItem = {
  id: string;
  kana?: string;
  kanji: string;
  meaning: string;
  level: string;
  exampleText?: string;
  favorite: boolean;
  category: string;
  sortOrder: number;
};

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#5c6473]" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <circle cx="11" cy="11" r="6.75" />
      <path d="M16 16l4 4" strokeLinecap="round" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#0f5252]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="4" y="4" width="7" height="16" rx="1.5" />
      <rect x="13" y="4" width="7" height="16" rx="1.5" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#586274]" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M9 6.75L15 12 9 17.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeartIcon({ active = false }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-6 w-6 ${active ? "text-[#ff7272]" : "text-[#9ca3af]"}`} fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 20.25l-1.35-1.23C5.4 14.27 2 11.16 2 7.34 2 4.39 4.39 2 7.34 2c1.67 0 3.27.77 4.31 2.09A5.72 5.72 0 0116 2c2.95 0 5.34 2.39 5.34 5.34 0 3.82-3.4 6.93-8.65 11.68L12 20.25z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.3" aria-hidden="true">
      <path d="M7 7l10 10M17 7L7 17" strokeLinecap="round" />
    </svg>
  );
}

function formatLevel(levelCode?: string | null) {
  if (!levelCode) {
    return "Chưa phân cấp";
  }

  return `Sơ cấp ${levelCode.trim().toUpperCase()}`;
}

function mapVocabularyItem(item: VocabularyResponse): VocabularyItem {
  return {
    id: item.id,
    kana: item.kana ?? undefined,
    kanji: item.kanji,
    meaning: item.meaningVi,
    level: formatLevel(item.levelCode),
    exampleText: item.exampleText ?? undefined,
    favorite: item.isFavorite,
    category: item.categoryCode ?? "jlpt",
    sortOrder: item.sortOrder,
  };
}

function compareVocabularyItems(left: VocabularyItem, right: VocabularyItem) {
  if (left.sortOrder !== right.sortOrder) {
    return left.sortOrder - right.sortOrder;
  }

  return left.kanji.localeCompare(right.kanji, "ja");
}

export function VocabularyLibraryView() {
  const { auth, isLoading: isAuthLoading } = useAuth();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "jlpt" | "favorite">("all");
  const [items, setItems] = useState<VocabularyItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [pendingFavoriteIds, setPendingFavoriteIds] = useState<string[]>([]);
  const deferredSearch = useDeferredValue(search);
  const userId = auth?.userId;

  useEffect(() => {
    if (isAuthLoading) {
      return;
    }

    if (activeTab === "favorite" && !userId) {
      return;
    }

    let cancelled = false;

    async function loadVocabularies() {
      setIsLoading(true);
      setErrorMessage("");

      try {
        if (activeTab === "favorite" && userId) {
          const favorites = await getFavoriteVocabularies(userId, {
            keyword: deferredSearch.trim() || undefined,
            page: 1,
            pageSize: 100,
          });

          if (cancelled) {
            return;
          }

          setItems(favorites.map((entry) => mapVocabularyItem(entry.vocabulary)).sort(compareVocabularyItems));
          return;
        }

        const vocabularies = await getVocabularies({
          keyword: deferredSearch.trim() || undefined,
          categoryCode: activeTab === "jlpt" ? "jlpt" : undefined,
          userId,
          page: 1,
          pageSize: 100,
        });

        if (cancelled) {
          return;
        }

        setItems(vocabularies.map(mapVocabularyItem).sort(compareVocabularyItems));
      } catch (error) {
        if (cancelled) {
          return;
        }

        const message = error instanceof Error ? error.message : "Không thể tải kho từ vựng.";
        setErrorMessage(message);
        showToast("error", message);
        setItems([]);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadVocabularies();

    return () => {
      cancelled = true;
    };
  }, [activeTab, deferredSearch, isAuthLoading, userId]);

  const helperMessage = useMemo(() => {
    if (activeTab === "favorite" && !userId && !isAuthLoading) {
      return "Đăng nhập để xem danh sách từ vựng yêu thích.";
    }

    if (errorMessage) {
      return errorMessage;
    }

    return "";
  }, [activeTab, errorMessage, isAuthLoading, userId]);

  const visibleItems = useMemo(() => {
    if (activeTab === "favorite" && !userId) {
      return [];
    }

    return items;
  }, [activeTab, items, userId]);

  async function handleToggleFavorite(item: VocabularyItem) {
    if (!userId) {
      showToast("warning", "Bạn cần đăng nhập để lưu từ vựng yêu thích.");
      return;
    }

    if (pendingFavoriteIds.includes(item.id)) {
      return;
    }

    setPendingFavoriteIds((current) => [...current, item.id]);

    const wasFavorite = item.favorite;

    setItems((current) => {
      const updated = current
        .map((entry) => (entry.id === item.id ? { ...entry, favorite: !wasFavorite } : entry))
        .filter((entry) => !(activeTab === "favorite" && wasFavorite && entry.id === item.id));

      return updated.sort(compareVocabularyItems);
    });

    try {
      if (wasFavorite) {
        await removeFavoriteVocabulary(userId, item.id);
        showToast("success", "Đã xóa khỏi danh sách yêu thích");
      } else {
        await addFavoriteVocabulary(userId, { vocabularyId: item.id });
        showToast("success", "Đã thêm vào danh sách yêu thích");
      }
    } catch (error) {
      setItems((current) => {
        const restored = activeTab === "favorite" && wasFavorite
          ? [...current, item]
          : current.map((entry) => (entry.id === item.id ? { ...entry, favorite: wasFavorite } : entry));

        return restored.sort(compareVocabularyItems);
      });

      const message = error instanceof Error ? error.message : "Không thể cập nhật yêu thích.";
      showToast("error", message);
    } finally {
      setPendingFavoriteIds((current) => current.filter((entryId) => entryId !== item.id));
    }
  }

  return (
    <main className="min-h-[calc(100svh-76px)] overflow-hidden bg-[#f7f8ff]">
      <div className="relative min-h-[calc(100svh-76px)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_60%_0%,rgba(170,255,162,0.25),transparent_18%),radial-gradient(circle_at_40%_12%,rgba(255,195,214,0.24),transparent_18%),radial-gradient(circle_at_70%_34%,rgba(255,210,235,0.16),transparent_14%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-55 [background-image:radial-gradient(circle_at_20%_10%,rgba(255,182,214,0.16)_0,rgba(255,182,214,0.16)_42px,transparent_43px),radial-gradient(circle_at_72%_30%,rgba(255,193,220,0.12)_0,rgba(255,193,220,0.12)_52px,transparent_53px)]" />

        <div className="relative mx-auto grid min-h-[calc(100svh-76px)] max-w-[1600px] lg:grid-cols-[350px_minmax(0,1fr)]">
          <aside className="border-r border-[#e4e6ef] bg-white/70 backdrop-blur-sm">
            <div className="pt-14">
              <button
                type="button"
                onClick={() => setActiveTab("all")}
                className="flex w-full items-center justify-between border-b border-[#eceff5] px-11 py-9 text-left transition hover:bg-[#f9fafc]"
              >
                <span className="text-[18px] font-black tracking-tight text-[#0d4c6a]">Kho từ vựng</span>
                <GridIcon />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("jlpt")}
                className="flex w-full items-center justify-between px-11 py-10 text-left transition hover:bg-[#f9fafc]"
              >
                <span className="text-[18px] font-black tracking-tight text-[#0d4c6a]">JLPT</span>
                <ChevronRightIcon />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("favorite")}
                className="flex w-full items-center justify-between px-11 pb-8 pt-0 text-left transition hover:bg-[#f9fafc]"
              >
                <span className="text-[18px] font-black tracking-tight text-[#0d4c6a]">Yêu thích</span>
                <HeartIcon active />
              </button>
            </div>
          </aside>

          <section className="px-6 pb-14 pt-10 sm:px-10 lg:px-14 xl:px-20">
            <div className="mx-auto max-w-[1180px]">
              <div className="flex justify-center">
                <Image src={magnifierMascot} alt="Mascot kính lúp" width={64} height={64} className="h-[56px] w-auto object-contain" priority />
              </div>

              <div className="mt-3">
                <div className="flex min-h-[92px] items-center gap-4 rounded-[999px] bg-white px-7 shadow-[0_10px_28px_rgba(15,23,42,0.10)]">
                  <SearchIcon />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Tìm từ vựng..."
                    className="h-full min-w-0 flex-1 bg-transparent py-7 text-[16px] text-[#22334d] outline-none placeholder:text-[#7d8798]"
                  />
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#7b7b7b] transition hover:brightness-95"
                    aria-label="Xóa từ khóa"
                  >
                    <CloseIcon />
                  </button>
                </div>
              </div>

              <div className="mt-14 pl-8 sm:pl-10">
                {helperMessage ? (
                  <div className="mb-6 rounded-[22px] border border-dashed border-[#d8dee8] bg-[#fbfcfd] px-6 py-8 text-[15px] text-[#68778f]">
                    {helperMessage}
                  </div>
                ) : null}

                <div className="divide-y divide-[#dfe4ef]">
                  {isLoading
                    ? Array.from({ length: 8 }).map((_, index) => (
                        <div key={`vocabulary-skeleton-${index}`} className="py-5">
                          <div className="h-4 w-14 animate-pulse rounded bg-[#e8edf5]" />
                          <div className="mt-2 h-7 w-24 animate-pulse rounded bg-[#e8edf5]" />
                          <div className="mt-2 h-5 w-32 animate-pulse rounded bg-[#e8edf5]" />
                          <div className="mt-3 h-8 w-24 animate-pulse rounded-full bg-[#e8edf5]" />
                        </div>
                      ))
                    : null}

                  {!isLoading
                    ? visibleItems.map((item) => (
                        <article key={item.id} className="flex items-start justify-between gap-4 py-5">
                          <div className="min-w-0 flex-1">
                            {item.kana ? (
                              <p className="text-[14px] font-bold leading-none text-[#07192f]">{item.kana}</p>
                            ) : (
                              <div className="h-[17px]" />
                            )}
                            <h2 className="mt-1 text-[22px] font-black leading-tight text-black">{item.kanji}</h2>
                            <p className="mt-1 text-[18px] text-[#5c6473]">{item.meaning}</p>
                            <div className="mt-2 inline-flex rounded-full bg-[#b8b8b8] px-4 py-1.5 text-[13px] font-semibold text-white">
                              {item.level}
                            </div>
                            {item.exampleText ? (
                              <p className="mt-2 line-clamp-2 text-[13px] leading-5 text-[#8090a6]">{item.exampleText}</p>
                            ) : null}
                          </div>

                          <button
                            type="button"
                            onClick={() => void handleToggleFavorite(item)}
                            disabled={pendingFavoriteIds.includes(item.id)}
                            className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgba(15,23,42,0.08)] transition hover:scale-[1.04] disabled:cursor-not-allowed disabled:opacity-50"
                            aria-label={item.favorite ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
                          >
                            <HeartIcon active={item.favorite} />
                          </button>
                        </article>
                      ))
                    : null}

                  {!isLoading && !helperMessage && visibleItems.length === 0 ? (
                    <div className="py-10 text-[15px] text-[#6d7889]">Không có từ vựng phù hợp với từ khóa hiện tại.</div>
                  ) : null}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
