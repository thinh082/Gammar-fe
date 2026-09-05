"use client";

import React from "react";

export type DaotaoHISFilterBarProps = {
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  onSearchSubmit?: () => void;
  onCreateNew?: () => void;
  onExportExcel?: () => void;
  createLabel?: string;
  placeholder?: string;
  filters?: React.ReactNode;
  extraButtons?: React.ReactNode;
};

export function DaotaoHISFilterBar({
  searchValue = "",
  onSearchChange,
  onSearchSubmit,
  onCreateNew,
  onExportExcel,
  createLabel = "Thêm mới (F2)",
  placeholder = "Từ khóa tìm kiếm...",
  filters,
  extraButtons,
}: DaotaoHISFilterBarProps) {
  return (
    <div className="card mb-2 rounded border border-slate-300 bg-white shadow-xs">
      <div className="card-body p-2">
        <div className="row g-2 align-items-center flex flex-wrap items-center justify-between gap-2">
          {/* Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 flex-1">
            {/* Search input icon */}
            <div className="relative min-w-[200px] sm:min-w-[280px] flex-1">
              <input
                type="text"
                value={searchValue}
                onChange={(e) => onSearchChange?.(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && onSearchSubmit?.()}
                placeholder={placeholder}
                className="form-control form-control-sm w-full rounded border border-slate-300 bg-white py-1 pl-8 pr-2 text-xs font-medium text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600"
              />
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400">
                <i className="ti ti-search text-xs" />
              </span>
            </div>

            {/* Custom filters (select, datepicker...) */}
            {filters}

            {/* Submit button */}
            {onSearchSubmit && (
              <button
                type="button"
                onClick={onSearchSubmit}
                className="btn btn-sm bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-2.5 py-1 rounded shadow-xs transition flex items-center gap-1"
              >
                <i className="ti ti-search text-xs" /> Tìm kiếm
              </button>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1.5 ms-auto">
            {extraButtons}

            {onExportExcel && (
              <button
                type="button"
                onClick={onExportExcel}
                className="btn btn-sm bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs px-2.5 py-1 rounded shadow-xs transition flex items-center gap-1"
              >
                <i className="ti ti-file-spreadsheet text-emerald-600 text-xs" /> Xuất Excel
              </button>
            )}

            {onCreateNew && (
              <button
                type="button"
                onClick={onCreateNew}
                className="btn btn-sm bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-2.5 py-1 rounded shadow-xs transition flex items-center gap-1"
              >
                <i className="ti ti-plus text-xs" /> {createLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
