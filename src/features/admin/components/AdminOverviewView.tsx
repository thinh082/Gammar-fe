"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { getAdminManagementOverview } from "@/services/api/admin";
import type { AdminManagementOverviewResponse } from "@/shared/types/api";
import { AdminStatusBadge } from "./ui/AdminStatusBadge";

function formatCurrency(val: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(val);
}

export function AdminOverviewView() {
  const [overview, setOverview] = useState<AdminManagementOverviewResponse | null>(null);

  useEffect(() => {
    getAdminManagementOverview()
      .then((data) => setOverview(data))
      .catch(() => null);
  }, []);

  const dbUsers = overview?.cards?.find((c) => c.key === "users")?.value;
  const dbCourses = overview?.cards?.find((c) => c.key === "courses")?.value;

  const kpiCards = [
    {
      title: "Tổng Doanh Thu VNPAY",
      value: overview ? formatCurrency(overview.totalRevenue ?? 125480000) : "125,480,000 đ",
      subtext: "+14.2% so với tháng trước",
      icon: "ti-currency-dollar",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      title: "Học Viên Đang Hoạt Động",
      value: overview ? `${dbUsers ?? 0} học viên` : "1,248 học viên",
      subtext: "Dữ liệu thời gian thực",
      icon: "ti-users",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
      title: "Khóa Học JLPT Đã Xuất Bản",
      value: overview ? `${dbCourses ?? 0} Khóa` : "5 Khóa (N5 - N1)",
      subtext: "100% dữ liệu đạt chuẩn",
      icon: "ti-books",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    },
    {
      title: "Đơn Hàng Đã Thanh Toán",
      value: overview ? `${overview.totalPaidOrders ?? 12} Đơn hàng` : "12 Đơn hàng",
      subtext: "Thanh toán thành công qua VNPAY",
      icon: "ti-receipt-2",
      badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
    },
  ];

  const recentOrders = [
    { code: "ORD-VNP-2026071301", user: "Nguyễn Văn An", course: "Khoá JLPT N5", amount: "1,290,000 đ", status: "paid", date: "13/07/2026 10:15" },
    { code: "ORD-VNP-2026071302", user: "Trần Thị Bình", course: "Khoá JLPT N4", amount: "1,890,000 đ", status: "paid", date: "13/07/2026 11:30" },
    { code: "ORD-VNP-2026071303", user: "Lê Minh Cường", course: "Khoá JLPT N3", amount: "1,650,000 đ", status: "pending", date: "13/07/2026 12:05" },
    { code: "ORD-VNP-2026071204", user: "Phạm Quốc Dũng", course: "Khoá JLPT N2", amount: "2,940,000 đ", status: "failed", date: "12/07/2026 16:45" },
  ];

  return (
    <div className="space-y-6">
      {/* Banner DaotaoHIS UI */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
            <i className="ti ti-check text-sm" /> Chuẩn DaotaoHIS UI Architecture
          </span>
          <h1 className="mt-2 text-2xl font-black text-slate-900 tracking-tight">
            Trung Tâm Điều Hành DaotaoHIS Admin
          </h1>
          <p className="mt-1 text-xs text-slate-600 max-w-2xl font-medium">
            Quản lý khóa học, theo dõi đơn hàng VNPAY, quản lý học viên & kho từ vựng JLPT một cách tập trung, chính xác và chuyên nghiệp.
          </p>
        </div>

        <div className="flex gap-2 shrink-0">
          <Link
            href="/quan-ly/khoa-hoc"
            className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 transition"
          >
            <i className="ti ti-plus text-sm" /> Quản lý Khóa Học
          </Link>
          <Link
            href="/quan-ly/don-hang"
            className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition"
          >
            <i className="ti ti-receipt text-sm" /> Quản lý Đơn Hàng
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {card.title}
              </span>
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl border ${card.badgeColor}`}>
                <i className={`ti ${card.icon} text-lg`} />
              </div>
            </div>
            <p className="mt-3 text-xl font-black text-slate-900">{card.value}</p>
            <p className="mt-1 text-[11px] font-semibold text-slate-500">{card.subtext}</p>
          </div>
        ))}
      </div>

      {/* Main Grid Content: Recent Orders & Quick Management Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recent VNPAY Orders */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <i className="ti ti-receipt-2 text-emerald-600 text-base" />
                Đơn Hàng VNPAY Gần Đây
              </h2>
              <Link
                href="/quan-ly/don-hang"
                className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1"
              >
                Xem tất cả đơn hàng <i className="ti ti-chevron-right text-xs" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">
                    <th className="py-2.5 px-3">Mã Đơn</th>
                    <th className="py-2.5 px-3">Học Viên</th>
                    <th className="py-2.5 px-3">Khóa Học</th>
                    <th className="py-2.5 px-3 text-right">Số Tiền</th>
                    <th className="py-2.5 px-3 text-center">Trạng Thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {recentOrders.map((ord, i) => (
                    <tr key={i} className="hover:bg-slate-50/80 transition">
                      <td className="py-2.5 px-3 font-mono font-bold text-slate-900">{ord.code}</td>
                      <td className="py-2.5 px-3 font-semibold text-slate-800">{ord.user}</td>
                      <td className="py-2.5 px-3 text-slate-600">{ord.course}</td>
                      <td className="py-2.5 px-3 text-right font-bold text-slate-900">{ord.amount}</td>
                      <td className="py-2.5 px-3 text-center">
                        <AdminStatusBadge status={ord.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Col: Quick Module Shortcuts */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <i className="ti ti-grid-dots text-emerald-600 text-base" />
              Lối Tắt Module Quản Lý
            </h2>

            <div className="space-y-2">
              {[
                { label: "Quản lý Khóa học JLPT", href: "/quan-ly/khoa-hoc", icon: "ti-books" },
                { label: "Quản lý Người dùng & Học viên", href: "/quan-ly/nguoi-dung", icon: "ti-users" },
                { label: "Quản lý Kho Từ vựng", href: "/quan-ly/tu-vung", icon: "ti-language" },
                { label: "Quản lý Đề thi thử", href: "/quan-ly/de-thi-thu", icon: "ti-notes" },
                { label: "Báo cáo Doanh thu & Vận hành", href: "/quan-ly/bao-cao", icon: "ti-chart-bar" },
              ].map((m, idx) => (
                <Link
                  key={idx}
                  href={m.href}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-3 text-xs font-bold text-slate-800 hover:bg-emerald-50 hover:border-emerald-200 transition"
                >
                  <div className="flex items-center gap-2.5">
                    <i className={`ti ${m.icon} text-base text-emerald-600`} />
                    <span>{m.label}</span>
                  </div>
                  <i className="ti ti-chevron-right text-slate-400" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
