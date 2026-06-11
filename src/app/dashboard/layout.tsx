"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import { useAuth } from "@/lib/auth-context";
import { useEffect } from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { auth, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !auth) {
      router.replace("/auth");
    }
  }, [auth, isLoading, router]);

  if (isLoading || !auth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f3f9fa]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#f3f9fa]">
      <div className="hidden w-60 shrink-0 border-r border-emerald-100/60 bg-white/70 backdrop-blur-xl lg:block">
        <Sidebar />
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="relative h-full w-64 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-3 py-3">
              <span className="text-xs font-semibold text-slate-500">Menu</span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>
            <Sidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <button
          type="button"
          className="fixed left-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-100 lg:hidden"
          onClick={() => setSidebarOpen(true)}
        >
          ☰
        </button>
        <main className="flex-1 px-4 py-6 pt-14 sm:px-6 sm:py-8 lg:px-8 lg:pt-8">
          {children}
        </main>
      </div>
    </div>
  );
}
