"use client";

import React from "react";

export type FilterFieldOption = {
  label: string;
  value: string;
};

export type FilterCustomField = {
  id: string;
  label: string;
  type: "text" | "select";
  value: string;
  onChange: (val: string) => void;
  options?: FilterFieldOption[];
  placeholder?: string;
};

export type DaotaoHISSideFilterProps = {
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  searchPlaceholder?: string;
  showDateFilter?: boolean;
  fromDate?: string;
  onFromDateChange?: (val: string) => void;
  toDate?: string;
  onToDateChange?: (val: string) => void;
  customFields?: FilterCustomField[];
  onFilterSubmit?: () => void;
  onExportExcel?: () => void;
  onExportPdf?: () => void;
  className?: string;
};

export function DaotaoHISSideFilter({
  searchValue,
  onSearchChange,
  searchPlaceholder = "Tìm kiếm từ khóa...",
  showDateFilter = false,
  fromDate,
  onFromDateChange,
  toDate,
  onToDateChange,
  customFields = [],
  onFilterSubmit,
  onExportExcel,
  onExportPdf,
  className = "",
}: DaotaoHISSideFilterProps) {
  return (
    <aside className={`w-full lg:w-[260px] shrink-0 space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs ${className}`}>
      <div className="border-b border-slate-100 pb-2 flex items-center justify-between">
        <h2 className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
          <i className="ti ti-filter text-emerald-600 text-sm" />
          Bộ Lọc Tìm Kiếm
        </h2>
      </div>

      <div className="space-y-3">
        {/* Search Keyword Input */}
        {onSearchChange !== undefined && (
          <div>
            <label className="mb-1 block text-[11px] font-bold text-slate-700">Mã / Tên từ khóa</label>
            <div className="relative">
              <input
                type="text"
                value={searchValue ?? ""}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full rounded-lg border border-slate-300 bg-slate-50/50 py-2 pl-3 pr-8 text-xs font-medium text-slate-800 placeholder-slate-400 outline-none transition focus:border-emerald-600 focus:bg-white focus:ring-2 focus:ring-emerald-600/15"
              />
              <i className="ti ti-search absolute right-2.5 top-2.5 text-xs text-slate-400" />
            </div>
          </div>
        )}

        {/* Custom Dynamic Fields */}
        {customFields.map((field) => (
          <div key={field.id}>
            <label className="mb-1 block text-[11px] font-bold text-slate-700">{field.label}</label>
            {field.type === "select" ? (
              <select
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-slate-50/50 py-2 px-2.5 text-xs font-semibold text-slate-800 outline-none transition focus:border-emerald-600 focus:bg-white"
              >
                {field.options?.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                placeholder={field.placeholder}
                className="w-full rounded-lg border border-slate-300 bg-slate-50/50 py-2 px-3 text-xs font-medium text-slate-800 outline-none transition focus:border-emerald-600 focus:bg-white"
              />
            )}
          </div>
        ))}

        {/* Date Filter: Từ ngày -> Đến ngày (Chỉ hiển thị khi showDateFilter = true) */}
        {showDateFilter && (
          <div className="space-y-2 border-t border-slate-100 pt-2">
            <div>
              <label className="mb-1 block text-[11px] font-bold text-slate-700">Từ ngày</label>
              <input
                type="date"
                value={fromDate ?? ""}
                onChange={(e) => onFromDateChange?.(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-slate-50/50 py-1.5 px-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold text-slate-700">Đến ngày</label>
              <input
                type="date"
                value={toDate ?? ""}
                onChange={(e) => onToDateChange?.(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-slate-50/50 py-1.5 px-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-emerald-600"
              />
            </div>
          </div>
        )}

        {/* Action Buttons Block */}
        <div className="pt-2 space-y-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onFilterSubmit}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#005bb5] py-2 px-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#004a94] active:scale-[0.98]"
          >
            <i className="ti ti-[#005bb5] ti-filter-check text-sm" />
            <span>Lọc danh sách</span>
          </button>

          {onExportExcel && (
            <button
              type="button"
              onClick={onExportExcel}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-600 py-2 px-3 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98]"
            >
              <i className="ti ti-file-spreadsheet text-sm" />
              <span>Xuất Excel</span>
            </button>
          )}

          {onExportPdf && (
            <button
              type="button"
              onClick={onExportPdf}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-red-600 py-2 px-3 text-xs font-bold text-white shadow-sm transition hover:bg-red-700 active:scale-[0.98]"
            >
              <i className="ti ti-file-type-pdf text-sm" />
              <span>Xuất PDF</span>
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
