"use client";

import React, { useEffect } from "react";

export type AdminModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave?: () => void;
  title: string;
  saveLabel?: string;
  closeLabel?: string;
  size?: "sm" | "md" | "lg" | "xl";
  children: React.ReactNode;
  loading?: boolean;
};

export function AdminModal({
  isOpen,
  onClose,
  onSave,
  title,
  saveLabel = "Lưu lại (F4)",
  closeLabel = "Đóng",
  size = "md",
  children,
  loading = false,
}: AdminModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "F4" && onSave) {
        e.preventDefault();
        onSave();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, onSave]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-xl",
    lg: "max-w-3xl",
    xl: "max-w-5xl",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div
        className={`w-full ${sizeClasses[size]} rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]`}
        role="dialog"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-emerald-700 bg-emerald-600 px-4 py-3 text-white">
          <h3 className="text-sm font-bold flex items-center gap-2">
            <i className="ti ti-edit text-base" />
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-emerald-100 hover:bg-white/20 hover:text-white transition"
          >
            <i className="ti ti-x text-lg" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs font-semibold text-slate-700">
          {children}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 px-4 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-100 transition"
          >
            {closeLabel}
          </button>

          {onSave && (
            <button
              type="button"
              disabled={loading}
              onClick={onSave}
              className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-50 transition"
            >
              {loading ? (
                <i className="ti ti-loader-2 animate-spin text-sm" />
              ) : (
                <i className="ti ti-device-floppy text-sm" />
              )}
              {saveLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
