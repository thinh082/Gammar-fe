"use client";

import React from "react";

export type AdminFilterToolbarProps = {
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  onSearchSubmit?: () => void;
  onCreateNew?: () => void;
  onExportExcel?: () => void;
  onExportPdf?: () => void;
  createLabel?: string;
  placeholder?: string;
  filters?: React.ReactNode;
  extraButtons?: React.ReactNode;
};

export function AdminFilterToolbar({
  searchValue = "",
  onSearchChange,
  onSearchSubmit,
  onCreateNew,
  onExportExcel,
  onExportPdf,
  createLabel = "Thêm mới (F2)",
  placeholder = "Từ khóa tìm kiếm (Mã, Tên, SĐT...)...",
  filters,
  extraButtons,
}: AdminFilterToolbarProps) {
  return (
    <div className="card mb-3 rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="card-body p-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Left Inputs & Filters */}
          <div className="flex flex-wrap items-center gap-3 flex-1">
            {/* Search Input Box */}
            <div className="relative min-w-[240px] sm:min-w-[320px] flex-1">
              <input
                type="text"
                value={searchValue}
                onChange={(e) => onSearchChange?.(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && onSearchSubmit?.()}
                placeholder={placeholder}
                className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-9 pr-3 text-xs font-semibold text-slate-800 placeholder-slate-400 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <i className="ti ti-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
            </div>

            {/* Extra Custom Filters (Datepicker, Select...) */}
            {filters}

            {/* Search Submit Button */}
            {onSearchSubmit && (
              <button
                type="button"
                onClick={onSearchSubmit}
                className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 transition"
              >
                <i className="ti ti-search text-sm" />
                Tìm kiếm
              </button>
            )}
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            {extraButtons}

            {onExportExcel && (
              <button
                type="button"
                onClick={onExportExcel}
                className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition"
              >
                <i className="ti ti-file-spreadsheet text-emerald-600 text-sm" />
                Xuất Excel
              </button>
            )}

            {onExportPdf && (
              <button
                type="button"
                onClick={onExportPdf}
                className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition"
              >
                <i className="ti ti-file-type-pdf text-red-600 text-sm" />
                Xuất PDF
              </button>
            )}

            {onCreateNew && (
              <button
                type="button"
                onClick={onCreateNew}
                className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 transition"
              >
                <i className="ti ti-plus text-sm" />
                {createLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
