"use client";

import React from "react";
import { DaotaoHISTopNavbar } from "./DaotaoHISTopNavbar";

export function AdminSidebar({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#eef2f7] text-slate-800 font-sans">
      {/* Top Navigation Bar with Click Dropdown Mega Menu */}
      <DaotaoHISTopNavbar />

      {/* Main Content View Container */}
      <main className="flex-1 p-3 sm:p-4 md:p-5 w-full mx-auto max-w-[1780px]">
        {children}
      </main>

      {/* Footer System Branding */}
      <footer className="border-t border-slate-200 bg-white px-4 py-2.5 text-center text-[11px] text-slate-500 font-medium">
        <span>Đơn vị phối hợp thực hiện: Gammar AI Tech • Phần mềm quản lý tổng thể DaotaoHIS UI • Email: hotro@gammar.edu.vn</span>
      </footer>
    </div>
  );
}
