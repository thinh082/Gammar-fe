"use client";

import React from "react";

export type ColumnDef<T> = {
  header: string;
  accessorKey?: keyof T;
  cell?: (row: T, index: number) => React.ReactNode;
  className?: string;
  headerClassName?: string;
};

export type DaotaoHISTableProps<T> = {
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

export function DaotaoHISTable<T extends Record<string, any>>({
  columns,
  data,
  loading = false,
  emptyText = "Không có dữ liệu phù hợp",
  totalCount = 0,
  currentPage = 1,
  pageSize = 10,
  onPageChange,
  onPageSizeChange,
}: DaotaoHISTableProps<T>) {
  const totalPages = Math.ceil(totalCount / pageSize) || 1;
  const startRecord = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endRecord = Math.min(currentPage * pageSize, totalCount);

  return (
    <div className="card rounded border border-slate-300 bg-white shadow-xs overflow-hidden">
      <div className="table-responsive" style={{ maxHeight: "calc(100vh - 220px)", overflowY: "auto" }}>
        <table className="table table-vcenter table-hover table-bordered card-table table-striped text-nowrap w-full text-left text-xs border-collapse">
          <thead className="sticky-top bg-slate-100 text-slate-800 font-bold border-b border-slate-300">
            <tr>
              <th className="w-1 text-center border-r border-slate-300 px-2 py-2 w-10">STT</th>
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className={`border-r border-slate-300 px-2.5 py-2 ${col.headerClassName || col.className || ""}`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {loading ? (
              <tr>
                <td colSpan={columns.length + 1} className="py-8 text-center text-slate-500 font-bold">
                  <i className="ti ti-loader-2 animate-spin text-lg text-emerald-600 me-2" />
                  Đang tải dữ liệu...
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="py-8 text-center text-slate-400 font-semibold">
                  <i className="ti ti-inbox text-2xl block mb-1 text-slate-300" />
                  {emptyText}
                </td>
              </tr>
            ) : (
              data.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-emerald-50/50 transition-colors">
                  <td className="text-center border-r border-slate-300 px-2 py-1.5 font-mono text-slate-500 font-bold text-[11px]">
                    {(currentPage - 1) * pageSize + rIdx + 1}
                  </td>
                  {columns.map((col, cIdx) => (
                    <td
                      key={cIdx}
                      className={`border-r border-slate-300 px-2.5 py-1.5 text-xs ${col.className || ""}`}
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

      {/* Pagination Footer */}
      <div className="card-footer d-flex align-items-center py-1.5 px-3 bg-slate-50 border-t border-slate-300 flex flex-wrap items-center justify-between text-xs text-slate-600 gap-2">
        <div>
          Hiển thị <strong>{startRecord} - {endRecord}</strong> trên <strong>{totalCount}</strong> bản ghi
        </div>

        {onPageChange && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
              className="btn btn-sm bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-40 px-2 py-0.5 rounded text-xs"
            >
              Trước
            </button>
            <span className="px-2 font-bold text-slate-800">
              {currentPage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => onPageChange(currentPage + 1)}
              className="btn btn-sm bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-40 px-2 py-0.5 rounded text-xs"
            >
              Sau
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
