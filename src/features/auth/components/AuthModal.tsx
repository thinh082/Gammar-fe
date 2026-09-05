"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { login, register, forgotPassword } from "@/services/api/auth";
import { useAuth } from "@/lib/auth-context";
import { showToast } from "@/shared/lib/toast-events";
import prompt4Image from "../../../../assets/prompt4.png";

type AuthMode = "login" | "register" | "forgot-password";

export function AuthModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [sendWelcomeEmail, setSendWelcomeEmail] = useState(true);
  const [loading, setLoading] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const { setAuth } = useAuth();

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose, open]);

  if (!open) return null;

  const submit = async () => {
    setLoading(true);

    try {
      if (mode === "forgot-password") {
        if (!email.trim()) {
          showToast("error", "Vui lòng nhập email.");
          setLoading(false);
          return;
        }
        const res = await forgotPassword(email.trim());
        showToast("success", res.message || "Mật khẩu tạm thời đã được gửi tới email của bạn.");
        setMode("login");
      } else {
        const auth =
          mode === "login"
            ? await login({ email, password })
            : await register({ email, password, fullName, sendWelcomeEmail });

        setAuth(auth);
        showToast("success", mode === "login" ? "Đăng nhập thành công" : "Tạo tài khoản thành công");
        onClose();
      }
    } catch (error) {
      showToast("error", error instanceof Error ? error.message : "Có lỗi xảy ra");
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
        className="relative w-full max-w-[980px] overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_rgba(15,23,42,0.28)]"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-500 transition hover:bg-white hover:text-slate-900"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>

        <div className="grid min-h-[470px] max-h-[80vh] lg:grid-cols-[0.88fr_1.12fr]">
          <section className="overflow-y-auto px-6 py-6 sm:px-8 lg:px-9">
            <div className="max-w-[320px]">
              <h2 className="text-[24px] font-black uppercase leading-[1.02] tracking-tight text-[#08333e] sm:text-[30px]">
                Học tiếng Nhật cùng Gammar
              </h2>
              <p className="mt-3 text-[13px] leading-6 text-slate-700">
                Đăng nhập để tiếp tục lộ trình học, luyện với AI và theo dõi tiến độ theo từng cấp độ JLPT.
              </p>

              {mode !== "forgot-password" ? (
                <div className="mt-4 rounded-[16px] border border-emerald-100 bg-emerald-50/70 p-1">
                  <div className="grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setMode("login");
                        setPassword("");
                      }}
                      className={`rounded-[12px] px-4 py-2.5 text-[13px] font-semibold transition ${
                        mode === "login" ? "bg-[#59d25d] text-white shadow-sm" : "text-emerald-800"
                      }`}
                    >
                      Đăng nhập
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMode("register");
                        setPassword("");
                      }}
                      className={`rounded-[12px] px-4 py-2.5 text-[13px] font-semibold transition ${
                        mode === "register" ? "bg-[#59d25d] text-white shadow-sm" : "text-emerald-800"
                      }`}
                    >
                      Đăng ký
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-4">
                  <p className="text-[14px] font-bold text-[#08333e]">Khôi phục mật khẩu</p>
                </div>
              )}

              <div className="mt-4 space-y-3">
                {mode === "register" ? (
                  <label className="block">
                    <span className="text-[13px] text-slate-700">Họ và tên</span>
                    <input
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      placeholder="Nguyễn Văn A"
                      className="mt-1.5 h-10 w-full rounded-[12px] border border-emerald-400 bg-white px-3.5 text-[13px] outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                    />
                  </label>
                ) : null}

                <label className="block">
                  <span className="text-[13px] text-slate-700">Email</span>
                  <input
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    type="email"
                    placeholder="Email đăng ký của bạn"
                    className="mt-1.5 h-10 w-full rounded-[12px] border border-emerald-400 bg-white px-3.5 text-[13px] outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                  />
                </label>

                {mode !== "forgot-password" ? (
                  <label className="block">
                    <span className="text-[13px] text-slate-700">Mật khẩu</span>
                    <input
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      type="password"
                      placeholder="Mật khẩu"
                      className="mt-1.5 h-10 w-full rounded-[12px] border border-emerald-400 bg-white px-3.5 text-[13px] outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                    />
                  </label>
                ) : null}

                <button
                  type="button"
                  onClick={submit}
                  disabled={loading}
                  className="mt-1 h-10 w-full rounded-full bg-[#59d25d] px-5 text-[13px] font-bold text-white shadow-[0_14px_26px_rgba(89,210,93,0.22)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? "Đang xử lý..." : mode === "forgot-password" ? "Gửi mật khẩu tạm thời" : mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}
                </button>

                {mode === "register" && (
                  <label className="flex items-center gap-2.5 mt-3.5 px-1 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={sendWelcomeEmail}
                      onChange={(e) => setSendWelcomeEmail(e.target.checked)}
                      className="h-4 w-4 rounded border-emerald-400 text-emerald-500 focus:ring-emerald-400 accent-emerald-500 cursor-pointer"
                    />
                    <span className="text-[12px] text-slate-600 font-medium leading-normal">
                      Đồng ý nhận thông tin lộ trình học tập qua Email
                    </span>
                  </label>
                )}
              </div>

              {mode === "login" ? (
                <button
                  type="button"
                  onClick={() => setMode("forgot-password")}
                  className="mt-3 text-[13px] text-[#315fe2] hover:underline text-left block"
                >
                  Quên mật khẩu?
                </button>
              ) : mode === "forgot-password" ? (
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className="mt-3 text-[13px] text-[#315fe2] hover:underline text-left block font-medium"
                >
                  Quay lại đăng nhập
                </button>
              ) : (
                <p className="mt-3 text-[12px] leading-5 text-slate-500">
                  Tạo tài khoản để lưu tiến độ, chọn cấp độ học và dùng các tính năng AI của Gammar.
                </p>
              )}

              {mode !== "forgot-password" && (
                <p className="mt-4 text-center text-[13px] text-slate-600">
                  {mode === "login" ? "Bạn chưa có tài khoản?" : "Đã có tài khoản?"}{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode(mode === "login" ? "register" : "login");
                      setPassword("");
                    }}
                    className="font-medium text-[#315fe2]"
                  >
                    {mode === "login" ? "Đăng ký ngay" : "Đăng nhập"}
                  </button>
                </p>
              )}
            </div>
          </section>

          <section className="relative hidden min-h-full overflow-hidden bg-[#eef8fe] lg:block">
            <div className="absolute inset-0">
              <Image src={prompt4Image} alt="Gammar auth visual" fill className="object-contain object-center" priority />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
