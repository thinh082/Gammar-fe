"use client";

import React from "react";
import { DaotaoHISTopNavbar } from "@/shared/components/layout/DaotaoHISTopNavbar";

export function DaotaoHISLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#eef2f7] text-slate-800 font-sans flex flex-col">
      {/* 1. TOP NAVBAR MEGA MENU (SixOs / DaotaoHIS Header) */}
      <DaotaoHISTopNavbar />

      {/* 2. MAIN BODY WORKSPACE (Full Width without Left Menu Sidebar) */}
      <main className="flex-1 overflow-y-auto p-2 sm:p-4 max-w-[1780px] mx-auto w-full">
        <div className="page-body m-0">
          <div className="container-fluid p-0">{children}</div>
        </div>
      </main>

      {/* Footer System Branding */}
      <footer className="border-t border-slate-200 bg-white px-4 py-2.5 text-center text-[11px] text-slate-500 font-medium">
        <span>Đơn vị phối hợp thực hiện: Gammar AI Tech • Phần mềm quản lý tổng thể Gammar Admin • Email: hotro@gammar.edu.vn</span>
      </footer>
    </div>
  );
}
