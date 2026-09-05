"use client";

import React from "react";

export function StatisticsDashboardView() {
  const kpis = [
    { label: "Doanh Thu Tháng", val: "125.480.000 đ", change: "+14.2%" },
    { label: "Học Viên Active", val: "1.248 Học viên", change: "+85 mới" },
    { label: "Khóa Học Đã Xuất Bản", val: "5 Khóa JLPT", change: "100% Data" },
    { label: "Tỷ Lệ Hoàn Thành Bài", val: "78.5%", change: "Đạt mục tiêu" },
  ];

  return (
    <div className="space-y-3">
      <div className="card border border-slate-300 bg-white p-3 rounded shadow-xs">
        <h1 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <i className="ti ti-chart-dots text-emerald-700 text-lg" />
          Thống Kê KPI Vận Hành Gammar
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Bảng chỉ số thống kê tăng trưởng doanh thu, tài khoản active và tỷ lệ học viên hoàn thành bài học.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {kpis.map((k, idx) => (
          <div key={idx} className="card border border-slate-300 bg-white p-3 rounded shadow-xs">
            <span className="text-[11px] font-bold uppercase text-slate-500">{k.label}</span>
            <p className="text-lg font-black text-slate-900 mt-1">{k.val}</p>
            <p className="text-xs font-bold text-emerald-600 mt-0.5">{k.change}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
