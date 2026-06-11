"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";

const stats = [
  { label: "Bài học đã hoàn thành", value: "0", sub: "Tổng số 24 bài", color: "text-emerald-700" },
  { label: "Số buổi luyện nói", value: "0", sub: "Tập trung phản xạ", color: "text-lime-700" },
  { label: "Số phút học hôm nay", value: "0", sub: "Mục tiêu: 30 phút", color: "text-sky-700" },
  { label: "Streak hiện tại", value: "0", sub: "ngày liên tiếp", color: "text-amber-700" },
];

const quickLinks = [
  { href: "/dashboard/lessons", label: "Bài học", desc: "Xem danh sách bài học theo lộ trình", gradient: "from-emerald-600 to-lime-500" },
  { href: "/dashboard/practice", label: "Luyện nói AI", desc: "Thực hành hội thoại với AI", gradient: "from-violet-600 to-indigo-500" },
  { href: "/dashboard/profile", label: "Hồ sơ", desc: "Cập nhật thông tin cá nhân", gradient: "from-amber-500 to-orange-500" },
];

const levels = [
  { name: "N5", label: "Nhập môn", lessons: 6, badge: "bg-emerald-100 text-emerald-800" },
  { name: "N4", label: "Cơ bản", lessons: 6, badge: "bg-lime-100 text-lime-800" },
  { name: "N3", label: "Trung cấp", lessons: 6, badge: "bg-amber-100 text-amber-800" },
  { name: "N2", label: "Nâng cao", lessons: 6, badge: "bg-rose-100 text-rose-800" },
];

export default function DashboardPage() {
  const { auth } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
          Chào mừng, {auth?.fullName || auth?.email || "bạn"}!
        </h1>
        <p className="mt-0.5 text-xs text-slate-500">Theo dõi tiến trình học tiếng Nhật của bạn.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">{s.label}</p>
            <p className={`mt-1 text-2xl font-black ${s.color}`}>{s.value}</p>
            <p className="mt-0.5 text-xs text-slate-500">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {quickLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className={`mb-2 h-1.5 w-10 rounded-full bg-gradient-to-r ${link.gradient}`} />
            <p className="text-sm font-bold text-slate-950 group-hover:text-emerald-700">{link.label}</p>
            <p className="mt-0.5 text-xs text-slate-500">{link.desc}</p>
          </Link>
        ))}
      </div>

      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-black tracking-tight text-slate-950">Lộ trình học</h2>
          <Link href="/dashboard/lessons" className="text-xs font-semibold text-emerald-600 hover:text-emerald-700">
            Xem tất cả
          </Link>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {levels.map((level) => (
            <div key={level.name} className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{level.name}</p>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${level.badge}`}>
                  {level.lessons} bài
                </span>
              </div>
              <p className="mt-1 text-base font-black text-slate-950">{level.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
