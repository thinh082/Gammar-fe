"use client";

import React from "react";

export type ColumnDef<T> = {
  header: string;
  accessorKey?: keyof T;
  cell?: (row: T, index: number) => React.ReactNode;
  className?: string;
  headerClassName?: string;
};

export type AdminDataGridProps<T> = {
  columns: ColumnDef<T>[];
  data: T[];
  loading?: boolean;
  emptyText?: string;
  totalCount?: number;
  currentPage?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
};

export function AdminDataGrid<T extends Record<string, any>>({
  columns,
  data,
  loading = false,
  emptyText = "Không tìm thấy dữ liệu phù hợp",
  totalCount = 0,
  currentPage = 1,
  pageSize = 10,
  onPageChange,
  onPageSizeChange,
}: AdminDataGridProps<T>) {
  const totalPages = Math.ceil(totalCount / pageSize) || 1;
  const startRecord = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endRecord = Math.min(currentPage * pageSize, totalCount);

  return (
    <div className="card rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      {/* Table Container */}
      <div className="overflow-x-auto min-h-[300px] max-h-[calc(100vh-280px)]">
        <table className="w-full text-left text-xs text-slate-800 border-collapse border-b border-slate-200">
          <thead className="sticky top-0 z-10 bg-slate-100 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-600 tracking-wider">
            <tr>
              <th className="w-12 border-r border-slate-200 px-3 py-2.5 text-center">STT</th>
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className={`border-r border-slate-200 px-3 py-2.5 ${col.headerClassName || col.className || ""}`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {loading ? (
              <tr>
                <td colSpan={columns.length + 1} className="py-12 text-center text-slate-400">
                  <div className="inline-flex items-center gap-2">
                    <i className="ti ti-loader-2 animate-spin text-xl text-emerald-600" />
                    <span className="font-bold">Đang tải dữ liệu hệ thống...</span>
                  </div>
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="py-12 text-center text-slate-400">
                  <i className="ti ti-inbox text-3xl mb-1 block text-slate-300" />
                  <p className="font-semibold">{emptyText}</p>
                </td>
              </tr>
            ) : (
              data.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-emerald-50/40 transition-colors">
                  <td className="border-r border-slate-200 px-3 py-2 text-center font-mono text-slate-500 font-bold">
                    {(currentPage - 1) * pageSize + rIdx + 1}
                  </td>
                  {columns.map((col, cIdx) => (
                    <td
                      key={cIdx}
                      className={`border-r border-slate-200 px-3 py-2 ${col.className || ""}`}
                    >
                      {col.cell
                        ? col.cell(row, rIdx)
                        : col.accessorKey
                        ? String(row[col.accessorKey] ?? "")
                        : null}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer Container */}
      <div className="flex flex-wrap items-center justify-between border-t border-slate-200 bg-slate-50/80 px-4 py-2.5 text-xs text-slate-600 gap-3">
        <div className="flex items-center gap-3">
          <span>
            Hiển thị <strong className="font-bold text-slate-900">{startRecord} - {endRecord}</strong> trên{" "}
            <strong className="font-bold text-slate-900">{totalCount}</strong> bản ghi
          </span>

          {onPageSizeChange && (
            <div className="flex items-center gap-1.5 ml-2">
              <span>Hiển thị</span>
              <select
                value={pageSize}
                onChange={(e) => onPageSizeChange(Number(e.target.value))}
                className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-bold text-slate-800 shadow-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>
          )}
        </div>

        {/* Page navigation controls */}
        {onPageChange && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-white transition"
              title="Trang trước"
            >
              <i className="ti ti-chevron-left text-sm" />
            </button>

            <span className="px-2 font-bold text-slate-800">
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => onPageChange(currentPage + 1)}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-white transition"
              title="Trang tiếp"
            >
              <i className="ti ti-chevron-right text-sm" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
