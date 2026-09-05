"use client";

import React, { useEffect } from "react";

export type DaotaoHISModalProps = {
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

export function DaotaoHISModal({
  isOpen,
  onClose,
  onSave,
  title,
  saveLabel = "Lưu lại (F4)",
  closeLabel = "Đóng",
  size = "md",
  children,
  loading = false,
}: DaotaoHISModalProps) {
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-900/50 backdrop-blur-xs">
      <div className={`w-full ${sizeClasses[size]} rounded border border-slate-300 bg-white shadow-xl flex flex-col max-h-[90vh]`}>
        {/* Header Modal */}
        <div className="modal-header py-2 bg-emerald-700 text-white px-3 flex items-center justify-between rounded-t">
          <h5 className="modal-title font-bold text-sm flex items-center gap-1.5">
            <i className="ti ti-edit text-base" /> {title}
          </h5>
          <button
            type="button"
            onClick={onClose}
            className="btn-close btn-close-white text-white opacity-80 hover:opacity-100"
          >
            <i className="ti ti-x text-lg" />
          </button>
        </div>

        {/* Body Modal */}
        <div className="modal-body p-3 flex-1 overflow-y-auto space-y-3 text-xs font-medium text-slate-700">
          {children}
        </div>

        {/* Footer Modal */}
        <div className="modal-footer py-2 px-3 bg-slate-50 border-t border-slate-300 flex items-center justify-end gap-2 rounded-b">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-sm bg-white border border-slate-300 text-slate-700 font-bold text-xs px-3 py-1 rounded hover:bg-slate-100"
          >
            {closeLabel}
          </button>

          {onSave && (
            <button
              type="button"
              disabled={loading}
              onClick={onSave}
              className="btn btn-sm bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3 py-1 rounded shadow-xs flex items-center gap-1"
            >
              {loading ? (
                <i className="ti ti-loader-2 animate-spin text-xs" />
              ) : (
                <i className="ti ti-device-floppy text-xs" />
              )}
              {saveLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
