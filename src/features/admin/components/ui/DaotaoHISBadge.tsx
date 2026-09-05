"use client";

import React from "react";

export type DaotaoHISBadgeProps = {
  status: string;
  label?: string;
};

export function DaotaoHISBadge({ status, label }: DaotaoHISBadgeProps) {
  const normalized = String(status).toLowerCase();

  let badgeClass = "bg-slate-100 text-slate-700 border-slate-300";
  let displayLabel = label || status;

  if (["active", "paid", "success", "published", "true", "1"].includes(normalized)) {
    badgeClass = "bg-emerald-50 text-emerald-700 border-emerald-300";
    displayLabel = label || (normalized === "active" ? "Hoạt động" : normalized === "paid" || normalized === "success" ? "Đã thanh toán" : "Đã xuất bản");
  } else if (["pending", "draft", "warning"].includes(normalized)) {
    badgeClass = "bg-amber-50 text-amber-800 border-amber-300";
    displayLabel = label || (normalized === "pending" ? "Chờ xử lý" : "Bản nháp");
  } else if (["failed", "cancelled", "inactive", "locked", "false", "0"].includes(normalized)) {
    badgeClass = "bg-rose-50 text-rose-700 border-rose-300";
    displayLabel = label || (normalized === "inactive" || normalized === "locked" ? "Tạm khóa" : normalized === "failed" ? "Thất bại" : "Đã hủy");
  }

  return (
    <span className={`inline-block rounded border px-2 py-0.5 text-[11px] font-bold ${badgeClass}`}>
      {displayLabel}
    </span>
  );
}
