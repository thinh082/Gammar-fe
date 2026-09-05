"use client";

import React from "react";

export type AdminStatusType =
  | "active"
  | "inactive"
  | "pending"
  | "paid"
  | "success"
  | "failed"
  | "cancelled"
  | "published"
  | "draft"
  | string;

export function AdminStatusBadge({ status, label }: { status: AdminStatusType; label?: string }) {
  const normalized = String(status).toLowerCase();

  let styles = "bg-slate-100 text-slate-700 border-slate-200";
  let dotColor = "bg-slate-400";
  let displayLabel = label || status;

  if (["active", "paid", "success", "published", "true", "1"].includes(normalized)) {
    styles = "bg-emerald-50 text-emerald-700 border-emerald-200";
    dotColor = "bg-emerald-500";
    displayLabel = label || (normalized === "active" ? "Hoạt động" : normalized === "paid" || normalized === "success" ? "Đã thanh toán" : "Đã xuất bản");
  } else if (["pending", "draft", "warning"].includes(normalized)) {
    styles = "bg-amber-50 text-amber-700 border-amber-200";
    dotColor = "bg-amber-500";
    displayLabel = label || (normalized === "pending" ? "Chờ xử lý" : "Bản nháp");
  } else if (["failed", "cancelled", "inactive", "locked", "false", "0"].includes(normalized)) {
    styles = "bg-rose-50 text-rose-700 border-rose-200";
    dotColor = "bg-rose-500";
    displayLabel = label || (normalized === "inactive" || normalized === "locked" ? "Đã khóa" : normalized === "failed" ? "Thất bại" : "Đã hủy");
  }

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${styles}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
      {displayLabel}
    </span>
  );
}
