"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import magnifierMascot from "../../../../assets/kinhlup.png";
import mockLeftImage from "../../../../assets/thithu/1.jpg";
import mockBannerImage from "../../../../assets/thithu/2.png";

type ExamLevel = {
  level: "N5" | "N4" | "N3" | "N2" | "N1";
  passingScore: string;
  duration: string;
  attendance: number;
  accent: string;
};

type ScheduleRound = {
  round: string;
  startDay: string;
  startDate: string;
  endDay: string;
  endDate: string;
};

type RankingItem = {
  name: string;
  level: string;
  score: string;
  streak: string;
};

type ExamHistoryItem = {
  level: string;
  date: string;
  score: string;
  result: string;
};

const examLevels: ExamLevel[] = [
  { level: "N5", passingScore: "80/180", duration: "90 phút", attendance: 6, accent: "bg-[#8fc61f]" },
  { level: "N4", passingScore: "90/180", duration: "125 phút", attendance: 9, accent: "bg-[#13a7b5]" },
  { level: "N3", passingScore: "95/180", duration: "140 phút", attendance: 21, accent: "bg-[#7b4aa7]" },
  { level: "N2", passingScore: "90/180", duration: "155 phút", attendance: 10, accent: "bg-[#e62b7d]" },
  { level: "N1", passingScore: "100/180", duration: "170 phút", attendance: 14, accent: "bg-[#d72638]" },
];

const scheduleRounds: ScheduleRound[] = [
  { round: "Lần 1", startDay: "T2", startDate: "01/06/2026", endDay: "CN", endDate: "07/06/2026" },
  { round: "Lần 2", startDay: "T2", startDate: "08/06/2026", endDay: "CN", endDate: "14/06/2026" },
  { round: "Lần 3", startDay: "T2", startDate: "15/06/2026", endDay: "CN", endDate: "21/06/2026" },
  { round: "Lần 4", startDay: "T2", startDate: "22/06/2026", endDay: "CN", endDate: "28/06/2026" },
  { round: "Lần 5", startDay: "T2", startDate: "29/06/2026", endDay: "T7", endDate: "04/07/2026" },
];

const rankingItems: RankingItem[] = [
  { name: "Ngọc Mai", level: "N3", score: "174/180", streak: "8 tuần liên tiếp" },
  { name: "Minh Khoa", level: "N2", score: "170/180", streak: "5 tuần liên tiếp" },
  { name: "Lan Hương", level: "N4", score: "168/180", streak: "4 tuần liên tiếp" },
  { name: "An Chi", level: "N5", score: "165/180", streak: "3 tuần liên tiếp" },
  { name: "Quốc Bảo", level: "N1", score: "162/180", streak: "2 tuần liên tiếp" },
];

const examHistoryItems: ExamHistoryItem[] = [
  { level: "N5", date: "15/06/2026", score: "142/180", result: "Đạt" },
  { level: "N4", date: "08/06/2026", score: "133/180", result: "Đạt" },
  { level: "N3", date: "01/06/2026", score: "121/180", result: "Chưa đạt" },
];

function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <path d="M8.25 4.75h7.5v3.5A3.75 3.75 0 0112 12a3.75 3.75 0 01-3.75-3.75v-3.5z" />
      <path d="M8.25 6H6.5A2.5 2.5 0 004 8.5 3.5 3.5 0 007.5 12" strokeLinecap="round" />
      <path d="M15.75 6h1.75A2.5 2.5 0 0120 8.5 3.5 3.5 0 0116.5 12" strokeLinecap="round" />
      <path d="M12 12v4.25M9.25 19.25h5.5" strokeLinecap="round" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <path d="M7 4.75h6.75L18.25 9v9.25A2 2 0 0116.25 20h-9.5a2 2 0 01-2-2V6.75a2 2 0 012-2z" />
      <path d="M13.5 4.75V9h4.25" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.5 12h7M8.5 15.5h5" strokeLinecap="round" />
    </svg>
  );
}

function HistoryIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <path d="M5.5 8.5V4.75M5.5 4.75H9M5.5 4.75l2.75 2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.2 15.2a7 7 0 106.05-10.15" strokeLinecap="round" />
      <path d="M12 8.5v4l2.75 1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowCircleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <circle cx="12" cy="12" r="8.2" />
      <path d="M10.25 8.75L13.5 12l-3.25 3.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GlobeTimeIcon() {
  return <span className="inline-flex h-4 w-4 rounded-full bg-[#8cd53f]" />;
}

function formatDate(date: Date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

function formatTime(date: Date) {
  return date.toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Ho_Chi_Minh",
  });
}

import { useAuth } from "@/lib/auth-context";
import { getUserExamHistory, type ExamResult } from "@/services/api/mock-exams";

export function MockExamView() {
  const router = useRouter();
  const { auth } = useAuth();
  const [activeTab, setActiveTab] = useState<"ranking" | "room" | "history">("room");
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [examHistory, setExamHistory] = useState<ExamResult[]>([]);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);

  useEffect(() => {
    const update = () => setCurrentTime(new Date());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (activeTab !== "history" || !auth?.userId) return;
    let cancelled = false;

    async function loadHistory() {
      try {
        setIsHistoryLoading(true);
        const data = await getUserExamHistory(Number(auth!.userId));
        if (!cancelled) setExamHistory(data);
      } catch {
        // Fallback
      } finally {
        if (!cancelled) setIsHistoryLoading(false);
      }
    }

    void loadHistory();
    return () => { cancelled = true; };
  }, [activeTab, auth?.userId]);

  return (
    <main className="min-h-[calc(100svh-76px)] bg-white">
      <section className="mx-auto max-w-[1260px] px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[26px] border border-[#eef3ea] bg-[radial-gradient(circle_at_top,rgba(184,255,169,0.18),transparent_26%),linear-gradient(180deg,#ffffff_0%,#fbfdf9_100%)] px-4 pb-8 pt-5 shadow-[0_16px_34px_rgba(15,23,42,0.08)] sm:px-7 lg:px-8">
          <div className="mx-auto max-w-[1140px]">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute left-1/2 top-1/2 h-[2px] w-[440px] -translate-x-1/2 -translate-y-1/2 bg-[#27364e]" />
                <div className="relative rounded-none border-[3px] border-[#27364e] bg-[#97d95d] px-12 py-2.5 text-[24px] font-black uppercase tracking-[0.04em] text-[#2d3c47]">
                  MJT TEST
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center gap-2.5 text-center">
              <div className="flex items-center gap-4">
                <h1 className="text-[34px] font-black uppercase tracking-[-0.05em] text-[#21395d] sm:text-[44px]">
                  Mori Japanese Test
                </h1>
                <Image src={magnifierMascot} alt="Mascot thi thu" width={68} height={68} className="hidden h-[72px] w-auto object-contain sm:block" />
              </div>
              <p className="text-[18px] text-[#2b3b54]">Thi thử JLPT online miễn phí</p>
            </div>

            <div className="mt-7 flex flex-col items-center gap-5 border-b border-[#e9edf2] pb-7">
              <div className="grid w-full max-w-[560px] gap-3 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setActiveTab("ranking")}
                  className={`rounded-[16px] px-4 py-8 text-center transition ${
                    activeTab === "ranking"
                      ? "bg-white shadow-[0_12px_28px_rgba(15,23,42,0.12)] ring-1 ring-[#e8edf3]"
                      : "bg-[#f6f6f6] hover:bg-[#f2f4f7]"
                  }`}
                >
                  <div className="mx-auto flex w-fit justify-center text-[#121212]"><TrophyIcon /></div>
                  <p className="mt-3 text-[18px] font-medium text-[#505b6d]">Xếp hạng</p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("room")}
                  className={`rounded-[16px] px-4 py-8 text-center transition ${
                    activeTab === "room"
                      ? "bg-white shadow-[0_12px_28px_rgba(15,23,42,0.12)] ring-1 ring-[#e8edf3]"
                      : "bg-[#f6f6f6] hover:bg-[#f2f4f7]"
                  }`}
                >
                  <div className="mx-auto flex w-fit justify-center text-[#121212]"><DocumentIcon /></div>
                  <p className="mt-3 text-[18px] font-medium text-[#505b6d]">Phòng thi</p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("history")}
                  className={`rounded-[16px] px-4 py-8 text-center transition ${
                    activeTab === "history"
                      ? "bg-white shadow-[0_12px_28px_rgba(15,23,42,0.12)] ring-1 ring-[#e8edf3]"
                      : "bg-[#f6f6f6] hover:bg-[#f2f4f7]"
                  }`}
                >
                  <div className="mx-auto flex w-fit justify-center text-[#121212]"><HistoryIcon /></div>
                  <p className="mt-3 text-[18px] font-medium text-[#505b6d]">Lịch sử thi</p>
                </button>
              </div>

              {activeTab === "room" ? (
                <div className="mt-2 flex w-full items-center justify-end">
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-[4px] border border-[#e5e7eb] bg-white px-4 py-2 text-[16px] text-[#27364e]"
                  >
                    <span className="text-[15px] font-semibold">EN</span>
                    English
                  </button>
                </div>
              ) : null}
            </div>

            <div className="mt-8">
              {activeTab === "room" ? (
                <div className="space-y-8">
                  <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_10px_24px_rgba(15,23,42,0.06)] ring-1 ring-[#edf1f6]">
                    <div className="hidden bg-[#5fd055] px-7 py-6 text-center sm:block">
                      <h2 className="text-[28px] font-black uppercase leading-tight tracking-[-0.04em] text-[#0f4d50] sm:text-[38px]">
                        Lịch thi thử JLPT miễn phí
                        <br />
                        tại app/website Gammar
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e4ece2] px-5 py-4 sm:px-7">
                      <div className="inline-flex items-center gap-3 text-[15px] text-[#21395d]">
                        <span>Giờ Việt Nam</span>
                        <span className="rounded-[4px] bg-[#0f990f] px-3 py-1 text-[18px] font-black text-white">
                          {currentTime ? formatTime(currentTime) : "--:--:--"}
                        </span>
                        <span>{currentTime ? formatDate(currentTime) : "--/--/----"}</span>
                      </div>

                      <div className="inline-flex items-center gap-3 text-[15px] text-[#21395d]">
                        <span>Đang online</span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e4f5d6]">
                          <GlobeTimeIcon />
                        </span>
                        <span className="text-[17px] font-black">105 người</span>
                      </div>
                    </div>

                    <div className="border-b border-[#eef2f5] px-5 py-5 text-center sm:px-7">
                      <p className="text-[28px] font-black tracking-[-0.04em] text-[#ff6a13]">
                        Từ 9h00 Thứ 2 {"->"} 23h59 Chủ nhật
                      </p>
                    </div>

                    <div className="grid grid-cols-[1.2fr_1fr_1fr] border-b border-[#eef2f5] px-5 py-4 text-center text-[20px] font-black text-[#0f4d50] sm:px-7">
                      <div />
                      <div>Bắt đầu</div>
                      <div>Kết thúc</div>
                    </div>

                    <div>
                      {scheduleRounds.map((item, index) => (
                        <div
                          key={item.round}
                          className={`grid grid-cols-[1.2fr_1fr_1fr] items-center px-5 py-4 text-[20px] font-black text-[#0f4d50] sm:px-7 ${
                            index % 2 === 1 ? "bg-[#f4fff2]" : "bg-white"
                          }`}
                        >
                          <div className="text-left text-[#53d35c]">• {item.round}</div>
                          <div className="text-center">{item.startDay} {item.startDate}</div>
                          <div className="text-center">{item.endDay} {item.endDate}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_10px_24px_rgba(15,23,42,0.06)] ring-1 ring-[#edf1f6]">
                    <div className="overflow-x-auto">
                      <table className="min-w-full">
                        <thead>
                          <tr className="border-b border-[#edf1f5] text-left text-[17px] font-black text-[#2c3b54]">
                            <th className="px-6 py-5">Trình độ</th>
                            <th className="px-6 py-5">Điểm đạt</th>
                            <th className="px-6 py-5">Thời gian làm bài</th>
                            <th className="px-6 py-5">Lịch thi</th>
                            <th className="px-6 py-5">Điểm danh</th>
                          </tr>
                        </thead>
                        <tbody>
                          {examLevels.map((item) => (
                            <tr key={item.level} className="border-b border-[#edf1f5] text-[17px] text-[#26354c]">
                              <td className="px-6 py-4">
                                <span className={`inline-flex min-w-[68px] items-center justify-center rounded-[2px] px-3.5 py-2.5 text-[17px] font-black text-white ${item.accent}`}>
                                  {item.level}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-[16px]">{item.passingScore}</td>
                              <td className="px-6 py-4 text-[16px]">{item.duration}</td>
                              <td className="px-6 py-4">
                                <button
                                  type="button"
                                  onClick={() => router.push(`/thi-thu/phong-thi?level=${item.level}`)}
                                  className="inline-flex items-center gap-2 rounded-[5px] bg-[#17c317] px-4 py-2.5 text-[16px] font-black text-white transition hover:brightness-105"
                                >
                                  <ArrowCircleIcon />
                                  Vào phòng thi
                                </button>
                              </td>
                              <td className="px-6 py-4">
                                <div className="inline-flex items-center gap-3 text-[16px]">
                                  <span className="inline-flex h-3.5 w-3.5 rounded-full bg-[#6aca22]" />
                                  <span className="font-semibold">{item.attendance} người</span>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_10px_24px_rgba(15,23,42,0.06)] ring-1 ring-[#edf1f6]">
                    <div className="grid gap-4 p-4 md:grid-cols-2">
                      <div className="relative min-h-[220px] overflow-hidden rounded-[18px] bg-[#f4f8fb]">
                        <Image
                          src={mockLeftImage}
                          alt="Thông tin phòng thi trái"
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover object-center"
                        />
                      </div>

                      <div className="relative min-h-[220px] overflow-hidden rounded-[18px] bg-[#f4f8fb]">
                        <Image
                          src={mockBannerImage}
                          alt="Thông tin phòng thi phải"
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover object-center"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}

              {activeTab === "ranking" ? (
                <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_10px_24px_rgba(15,23,42,0.06)] ring-1 ring-[#edf1f6]">
                  <div className="border-b border-[#edf1f5] px-6 py-5 sm:px-7">
                    <h2 className="text-[28px] font-black tracking-[-0.04em] text-[#21395d]">Bảng xếp hạng tuần này</h2>
                    <p className="mt-2 text-[15px] text-[#6d7a8c]">Danh sách học viên đạt thành tích thi thử cao nhất.</p>
                  </div>
                  <div className="divide-y divide-[#edf1f5]">
                    {rankingItems.map((item, index) => (
                      <div key={item.name} className="grid gap-4 px-6 py-4 sm:grid-cols-[68px_1.2fr_0.8fr_0.8fr] sm:px-7">
                        <div className="text-[24px] font-black text-[#59c64d]">#{index + 1}</div>
                        <div>
                          <p className="text-[20px] font-black text-[#21395d]">{item.name}</p>
                          <p className="mt-1 text-[14px] text-[#6b7687]">Trình độ {item.level}</p>
                        </div>
                        <div>
                          <p className="text-[14px] font-bold uppercase tracking-[0.12em] text-[#8aa05f]">Điểm cao nhất</p>
                          <p className="mt-2 text-[20px] font-black text-[#21395d]">{item.score}</p>
                        </div>
                        <div>
                          <p className="text-[14px] font-bold uppercase tracking-[0.12em] text-[#8aa05f]">Chuỗi thi</p>
                          <p className="mt-2 text-[17px] font-bold text-[#21395d]">{item.streak}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {activeTab === "history" ? (
                <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_10px_24px_rgba(15,23,42,0.06)] ring-1 ring-[#edf1f6]">
                  <div className="border-b border-[#edf1f5] px-6 py-5 sm:px-7">
                    <h2 className="text-[28px] font-black tracking-[-0.04em] text-[#21395d]">Lịch sử thi gần đây</h2>
                    <p className="mt-2 text-[15px] text-[#6d7a8c]">Nhật ký lịch sử làm bài thi thử của bạn.</p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="min-w-full">
                      <thead>
                        <tr className="border-b border-[#edf1f5] text-left text-[17px] font-black text-[#2c3b54]">
                          <th className="px-6 py-4">Trình độ</th>
                          <th className="px-6 py-4">Ngày thi</th>
                          <th className="px-6 py-4">Điểm số</th>
                          <th className="px-6 py-4">Kết quả</th>
                        </tr>
                      </thead>
                      <tbody>
                        {examHistoryItems.map((item) => (
                          <tr key={`${item.level}-${item.date}`} className="border-b border-[#edf1f5] text-[16px] text-[#26354c]">
                            <td className="px-6 py-4 font-black">{item.level}</td>
                            <td className="px-6 py-4">{item.date}</td>
                            <td className="px-6 py-4">{item.score}</td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex rounded-full px-3.5 py-1.5 text-[14px] font-black ${
                                item.result === "Đạt" ? "bg-[#e4f8dc] text-[#169835]" : "bg-[#fff0f0] text-[#d14343]"
                              }`}>
                                {item.result}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
