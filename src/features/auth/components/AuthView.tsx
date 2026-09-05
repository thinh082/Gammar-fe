"use client";

import { useState } from "react";
import Image from "next/image";
import { login, register } from "@/services/api/auth";
import type { AuthResponse } from "@/lib/types";
import { Shell } from "@/shared/components/layout/Shell";
import { showToast } from "@/shared/lib/toast-events";

type AuthMode = "login" | "register";

export function AuthView({ onSuccess }: { onSuccess: (auth: AuthResponse) => void }) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);

    try {
      const auth =
        mode === "login"
          ? await login({ email, password })
          : await register({ email, password, fullName });

      showToast("success", mode === "login" ? "Đăng nhập thành công" : "Tạo tài khoản thành công");
      onSuccess(auth);
    } catch (e) {
      showToast("error", e instanceof Error ? e.message : "Có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Shell>
      <div className="relative mx-auto overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/70 p-3 shadow-[0_30px_80px_rgba(16,185,129,0.12)] backdrop-blur-2xl sm:rounded-[2rem] sm:p-6 lg:p-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-emerald-300/25 blur-3xl max-sm:opacity-40" />
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-lime-200/40 blur-3xl max-sm:opacity-30" />
          <div className="absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-emerald-100/70 blur-3xl max-sm:opacity-30" />
        </div>

        <div className="relative z-10 grid min-h-[calc(100svh-2rem)] items-stretch gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <section className="relative hidden overflow-hidden rounded-[2rem] border border-emerald-100 bg-[linear-gradient(160deg,#fafffb_0%,#eefcf3_48%,#dff7e6_100%)] p-8 text-slate-900 shadow-xl shadow-emerald-950/5 lg:flex lg:flex-col lg:justify-between">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-lime-400 to-emerald-500" />

            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm font-semibold text-emerald-800 shadow-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Gammar AI Learning
              </div>

              <div className="max-w-xl space-y-5">
                <h1 className="text-5xl font-black leading-[1.02] tracking-tight text-slate-950 xl:text-6xl">
                  Nền tảng đào tạo tiếng Nhật dành cho người học từ cơ bản đến nâng cao.
                </h1>
                <p className="max-w-lg text-lg leading-8 text-slate-600">
                  Hệ thống học tập được thiết kế để luyện từ vựng, ngữ pháp, nghe nói và theo dõi
                  tiến trình học một cách rõ ràng, hiệu quả.
                </p>
              </div>
            </div>

            <div className="grid gap-3 text-sm sm:grid-cols-3">
              <div className="rounded-3xl border border-emerald-100 bg-white/90 p-4 shadow-sm">
                <p className="text-2xl font-black text-emerald-700">N5</p>
                <p className="mt-1 text-slate-600">Lộ trình nền tảng</p>
              </div>
              <div className="rounded-3xl border border-emerald-100 bg-white/90 p-4 shadow-sm">
                <p className="text-2xl font-black text-emerald-700">AI</p>
                <p className="mt-1 text-slate-600">Luyện phản xạ</p>
              </div>
              <div className="rounded-3xl border border-emerald-100 bg-white/90 p-4 shadow-sm">
                <p className="text-2xl font-black text-emerald-700">24/7</p>
                <p className="mt-1 text-slate-600">Luôn sẵn sàng</p>
              </div>
            </div>
          </section>

          <section className="relative overflow-hidden rounded-[1.5rem] border border-emerald-100 bg-white/95 p-4 shadow-2xl shadow-emerald-950/10 sm:rounded-[2rem] sm:p-8">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-lime-400 to-emerald-600" />

            <div className="mb-5 text-center sm:mb-7">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-[1.25rem] border border-emerald-100 bg-gradient-to-br from-white to-emerald-50 p-2 shadow-lg shadow-emerald-950/5 sm:mb-4 sm:h-18 sm:w-18 sm:rounded-[1.4rem]">
                <Image
                  src="/gammar-logo.png"
                  alt="Gammar logo"
                  width={72}
                  height={72}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
              <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                {mode === "login" ? "Đăng nhập" : "Đăng ký"}
              </h2>
              <p className="mt-2 text-sm text-slate-500 sm:text-base">
                {mode === "login" ? "Tiếp tục vào trang học của bạn" : "Tạo tài khoản mới trong vài giây"}
              </p>
            </div>

            <div className="mb-5 rounded-[1.25rem] border border-emerald-100 bg-emerald-50/70 p-1 sm:mb-6 sm:rounded-[1.4rem] sm:p-1.5">
              <div className="grid grid-cols-2 gap-1">
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className={`rounded-[1rem] px-3 py-2.5 text-sm font-bold transition sm:rounded-[1.1rem] sm:px-4 sm:py-3 ${
                    mode === "login"
                      ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20"
                      : "text-emerald-800 hover:bg-white/80"
                  }`}
                >
                  Đăng nhập
                </button>
                <button
                  type="button"
                  onClick={() => setMode("register")}
                  className={`rounded-[1rem] px-3 py-2.5 text-sm font-bold transition sm:rounded-[1.1rem] sm:px-4 sm:py-3 ${
                    mode === "register"
                      ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20"
                      : "text-emerald-800 hover:bg-white/80"
                  }`}
                >
                  Đăng ký
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {mode === "register" && (
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Họ và tên</span>
                  <input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100 sm:py-3.5"
                  />
                </label>
              )}

              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Email</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100 sm:py-3.5"
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Mật khẩu</span>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="••••••••"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100 sm:py-3.5"
                />
              </label>

              <button
                type="button"
                onClick={submit}
                disabled={loading}
                className="w-full rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-lime-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/25 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 sm:py-3.5"
              >
                {loading ? "Đang xử lý..." : mode === "login" ? "Đăng nhập" : "Đăng ký tài khoản"}
              </button>
            </div>

            <div className="my-5 flex items-center gap-4 sm:my-6">
              <div className="h-px flex-1 bg-emerald-100" />
              <span className="whitespace-nowrap text-sm text-slate-500">Hoặc</span>
              <div className="h-px flex-1 bg-emerald-100" />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <button
                type="button"
                className="flex h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50 sm:h-12 sm:px-4"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1877F2] text-lg font-bold leading-none text-white">
                  f
                </span>
                Facebook
              </button>
              <button
                type="button"
                className="flex h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50 sm:h-12 sm:px-4"
              >
                <span className="text-2xl font-bold leading-none text-[#4285F4]">G</span>
                Google
              </button>
            </div>
          </section>
        </div>
      </div>
    </Shell>
  );
}
