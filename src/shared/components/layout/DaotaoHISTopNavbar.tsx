"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import owlMascot from "../../../../assets/ChatGPT Image 21_47_43 8 thg 6, 2026.png";

export type NavItem = {
  label: string;
  href: string;
  icon: string;
  description?: string;
  badge?: string;
};

export type NavGroup = {
  id: "quan-ly" | "bao-cao" | "thong-ke";
  title: string;
  icon: string;
  sections: {
    sectionTitle: string;
    items: NavItem[];
  }[];
};

const adminNavData: NavGroup[] = [
  {
    id: "quan-ly",
    title: "Quản Lý",
    icon: "ti-apps",
    sections: [
      {
        sectionTitle: "ĐÀO TẠO & KHÓA HỌC",
        items: [
          { label: "Khóa học JLPT", href: "/quan-ly/khoa-hoc", icon: "ti-books", description: "Quản lý danh sách khóa N5-N1", badge: "Core" },
          { label: "Danh mục sản phẩm", href: "/quan-ly/san-pham", icon: "ti-category", description: "Phân loại sản phẩm khóa học" },
          { label: "Chương & Bài học", href: "/quan-ly/bai-hoc", icon: "ti-file-text", description: "Quản lý nội dung bài giảng & quiz" },
          { label: "Học viên khóa học", href: "/quan-ly/khoa-hoc-hoc-vien", icon: "ti-school", description: "Phân quyền khóa học cho học viên" },
        ],
      },
      {
        sectionTitle: "DỮ LIỆU ĐÀO TẠO",
        items: [
          { label: "Kho từ vựng", href: "/quan-ly/tu-vung", icon: "ti-language", description: "Tra cứu & quản lý từ vựng N5-N1" },
          { label: "Đề thi thử JLPT", href: "/quan-ly/de-thi-thu", icon: "ti-notes", description: "Quản lý phòng thi thử trực tuyến" },
        ],
      },
      {
        sectionTitle: "TÀI CHÍNH & ĐƠN HÀNG",
        items: [
          { label: "Tài chính & Đơn hàng VNPAY", href: "/quan-ly/don-hang", icon: "ti-receipt-2", description: "Đối soát thanh toán & hóa đơn VNPAY", badge: "VNPay" },
        ],
      },
    ],
  },
  {
    id: "bao-cao",
    title: "Báo Cáo",
    icon: "ti-chart-bar",
    sections: [
      {
        sectionTitle: "BÁO CÁO ĐỊNH KỲ NỘP SỞ GD&ĐT",
        items: [
          { label: "Báo cáo Thống kê Học viên & Đào tạo", href: "/quan-ly/bao-cao?tab=so-gddt", icon: "ti-file-certificate", description: "File mẫu nộp Sở GD&ĐT 6 tháng/năm" },
        ],
      },
      {
        sectionTitle: "BÁO CÁO NỘI BỘ TRUNG TÂM",
        items: [
          { label: "Báo cáo Doanh thu & VNPAY", href: "/quan-ly/bao-cao?tab=doanh-thu", icon: "ti-cash", description: "Tổng hợp dòng tiền và doanh số" },
          { label: "Báo cáo Tiến độ & Chuyên cần Học viên", href: "/quan-ly/bao-cao?tab=tien-do", icon: "ti-user-check", description: "Tiến độ học thực tế & điểm danh" },
          { label: "Báo cáo Đánh giá Chất lượng Đào tạo", href: "/quan-ly/bao-cao?tab=chat-luong", icon: "ti-star", description: "Đánh giá khóa học & khảo sát" },
        ],
      },
    ],
  },
  {
    id: "thong-ke",
    title: "Thống Kê",
    icon: "ti-chart-dots",
    sections: [
      {
        sectionTitle: "THỐNG KÊ TỔNG QUAN",
        items: [
          { label: "Thống kê KPI Vận hành", href: "/quan-ly/thong-ke", icon: "ti-dashboard", description: "Tỷ lệ tăng trưởng & KPI trung tâm" },
          { label: "Thống kê Lượt thi thử JLPT", href: "/quan-ly/thong-ke?tab=exam", icon: "ti-report-analytics", description: "Phân tích điểm số & tỷ lệ đạt" },
        ],
      },
    ],
  },
];

export function DaotaoHISTopNavbar() {
  const pathname = usePathname();
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const toggleMenu = (id: string) => {
    setActiveMenuId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveMenuId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setActiveMenuId(null);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-[#005bb5] text-white shadow-md select-none" ref={dropdownRef}>
      {/* Top Main Bar */}
      <div className="flex h-14 items-center justify-between px-4 sm:px-6">
        {/* Left Brand Logo & Primary Menu Links */}
        <div className="flex items-center gap-6">
          <Link href="/quan-ly" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm shadow-inner">
              <Image src={owlMascot} alt="Gammar Logo" width={28} height={28} className="h-7 w-7 object-cover" />
            </div>
            <div className="leading-tight">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-300 block">Hệ thống quản lý</span>
              <span className="text-sm font-black tracking-wide text-white">GAMMAR ADMIN</span>
            </div>
          </Link>

          {/* 3 Main Header Menu Groups (Click Open Dropdown) */}
          <nav className="hidden md:flex items-center gap-1">
            {adminNavData.map((group) => {
              const isOpen = activeMenuId === group.id;

              return (
                <div key={group.id} className="relative">
                  <button
                    type="button"
                    onClick={() => toggleMenu(group.id)}
                    className={`flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-bold transition-all ${
                      isOpen
                        ? "bg-white text-[#005bb5] shadow-sm"
                        : "text-white/90 hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    <i className={`ti ${group.icon} text-sm`} />
                    <span>{group.title}</span>
                    <i className={`ti ${isOpen ? "ti-chevron-up" : "ti-chevron-down"} text-xs transition-transform`} />
                  </button>

                  {/* Mega Dropdown Panel (SixOs / DaotaoHIS Mega Menu) */}
                  {isOpen && (
                    <div className="absolute left-0 top-[calc(100%+8px)] z-50 min-w-[620px] max-w-[850px] rounded-xl bg-white p-5 text-slate-800 shadow-[0_20px_60px_rgba(0,0,0,0.25)] ring-1 ring-slate-200 animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="grid grid-cols-2 gap-6">
                        {group.sections.map((section, sIdx) => (
                          <div key={sIdx} className="space-y-2">
                            <p className="border-b border-slate-100 pb-1 text-[11px] font-black uppercase tracking-wider text-emerald-700">
                              {section.sectionTitle}
                            </p>
                            <div className="space-y-1">
                              {section.items.map((item) => {
                                const isItemActive = pathname === item.href || (item.href !== "/quan-ly" && pathname.startsWith(item.href));

                                return (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setActiveMenuId(null)}
                                    className={`flex items-start gap-3 rounded-lg p-2 transition-colors ${
                                      isItemActive
                                        ? "bg-emerald-50 text-emerald-900 font-bold border-l-4 border-emerald-600"
                                        : "hover:bg-slate-50 text-slate-700 hover:text-slate-900"
                                    }`}
                                  >
                                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-600">
                                      <i className={`ti ${item.icon} text-base`} />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <div className="flex items-center gap-2">
                                        <span className="text-xs font-bold leading-tight">{item.label}</span>
                                        {item.badge && (
                                          <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[9px] font-bold text-emerald-800">
                                            {item.badge}
                                          </span>
                                        )}
                                      </div>
                                      {item.description && (
                                        <p className="mt-0.5 text-[11px] text-slate-500 line-clamp-1">{item.description}</p>
                                      )}
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Right Actions & Admin User Info */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-200 border border-emerald-400/30">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Hệ thống vận hành
          </span>

          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-lg border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20 transition"
          >
            <i className="ti ti-external-link text-sm" />
            <span className="hidden sm:inline">Trang học viên</span>
          </Link>

          <div className="flex items-center gap-2 border-l border-white/20 pl-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#005bb5] font-bold text-xs shadow-sm">
              AD
            </div>
            <div className="hidden lg:block leading-tight text-right">
              <p className="text-xs font-bold text-white">Quản Trị Viên</p>
              <p className="text-[10px] text-emerald-200">admin@gammar.edu.vn</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
