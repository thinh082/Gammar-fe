"use client";

import { useEffect, useRef, useState } from "react";
import { changePassword } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { showToast } from "@/shared/lib/toast-events";

export function ChangePasswordModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const { auth } = useAuth();

  useEffect(() => {
    if (!open) return;

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose, open]);

  if (!open) return null;

  const submit = async () => {
    if (!auth?.userId) {
      showToast("error", "Bạn cần đăng nhập để thực hiện chức năng này.");
      return;
    }

    if (!currentPassword.trim() || !newPassword.trim() || !confirmPassword.trim()) {
      showToast("error", "Vui lòng điền đầy đủ các thông tin.");
      return;
    }

    if (newPassword !== confirmPassword) {
      showToast("error", "Mật khẩu xác nhận không khớp.");
      return;
    }

    if (newPassword.length < 6) {
      showToast("error", "Mật khẩu mới phải từ 6 ký tự trở lên.");
      return;
    }

    setLoading(true);

    try {
      await changePassword(auth.userId, {
        currentPassword,
        newPassword,
      });

      showToast("success", "Đổi mật khẩu thành công!");
      onClose();
    } catch (error) {
      showToast("error", error instanceof Error ? error.message : "Có lỗi xảy ra khi đổi mật khẩu");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/45 px-4 py-6 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (!panelRef.current?.contains(event.target as Node)) {
          onClose();
        }
      }}
    >
      <div
        ref={panelRef}
        className="relative w-full max-w-[480px] overflow-hidden rounded-[28px] bg-white p-6 sm:p-8 shadow-[0_30px_80px_rgba(15,23,42,0.28)]"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>

        <div>
          <h2 className="text-[22px] font-black uppercase leading-[1.02] tracking-tight text-[#08333e] sm:text-[26px]">
            Thay đổi mật khẩu
          </h2>
          <p className="mt-2 text-[13px] leading-6 text-slate-500">
            Vui lòng nhập mật khẩu cũ và thiết lập mật khẩu mới cho tài khoản của bạn.
          </p>

          <div className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <span className="text-[13px] font-semibold text-slate-700">Mật khẩu cũ</span>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Nhập mật khẩu hiện tại"
                className="w-full rounded-[14px] border border-slate-200 bg-slate-50 px-4 py-3 text-[14px] outline-none transition focus:border-emerald-500 focus:bg-white"
                required
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-[13px] font-semibold text-slate-700">Mật khẩu mới</span>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Tối thiểu 6 ký tự"
                className="w-full rounded-[14px] border border-slate-200 bg-slate-50 px-4 py-3 text-[14px] outline-none transition focus:border-emerald-500 focus:bg-white"
                required
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-[13px] font-semibold text-slate-700">Xác nhận mật khẩu mới</span>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Nhập lại mật khẩu mới"
                className="w-full rounded-[14px] border border-slate-200 bg-slate-50 px-4 py-3 text-[14px] outline-none transition focus:border-emerald-500 focus:bg-white"
                required
              />
            </div>

            <button
              type="button"
              onClick={() => void submit()}
              disabled={loading}
              className="mt-6 flex w-full items-center justify-center rounded-full bg-[#ff730a] py-3.5 text-[14px] font-bold text-white transition hover:brightness-105 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60"
            >
              {loading ? "Đang xử lý..." : "Cập nhật mật khẩu"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
