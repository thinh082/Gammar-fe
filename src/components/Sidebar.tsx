"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

const links = [
  { href: "/dashboard", label: "Tổng quan", icon: "◆" },
  { href: "/dashboard/lessons", label: "Bài học", icon: "▣" },
  { href: "/dashboard/practice", label: "Luyện nói AI", icon: "◈" },
  { href: "/dashboard/profile", label: "Hồ sơ", icon: "◉" },
];

export function Sidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();
  const { auth, logout } = useAuth();
  const router = useRouter();

  return (
    <aside className="flex h-full flex-col border-r border-slate-200/60 bg-white/80 backdrop-blur-xl p-3">
      <div className="mb-6 flex items-center gap-3 px-3 pt-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-lime-500 text-sm font-black text-white shadow-sm">
          G
        </div>
        <div>
          <p className="text-sm font-black tracking-tight text-slate-900">Gammar</p>
          <p className="text-[11px] font-medium text-slate-500">Japanese Academy</p>
        </div>
      </div>

      <nav className="flex flex-col gap-1">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <span className={`w-5 text-center text-base transition-colors duration-200 ${isActive ? "text-emerald-500" : "text-slate-400"}`}>
                {link.icon}
              </span>
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-slate-200/60 pt-4">
        <div className="flex items-center gap-3 px-3 pb-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-lime-500 text-xs font-bold text-white shadow-sm">
            {auth?.fullName?.charAt(0)?.toUpperCase() || auth?.email?.charAt(0)?.toUpperCase() || "?"}
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-slate-900">{auth?.fullName || "User"}</p>
            <p className="truncate text-[10px] text-slate-500">{auth?.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => { logout(); router.replace("/auth"); }}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition-all duration-200 hover:bg-red-50 hover:text-red-600"
        >
          <span className="w-5 text-center text-base text-slate-400">↩</span>
          Đăng xuất
        </button>
      </div>
    </aside>
  );
}
