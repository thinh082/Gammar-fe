"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import owlMascot from "../../../../assets/ChatGPT Image 21_47_43 8 thg 6, 2026.png";

type ManagementMenu = {
  id: string;
  label: string;
  activePrefixes: string[];
  items: { label: string; description: string; href: string }[];
};

const managementMenus: ManagementMenu[] = [
  {
    id: "quan-ly",
    label: "Quản lý",
    activePrefixes: [
      "/quan-ly",
      "/quan-ly/khoa-hoc",
      "/quan-ly/nguoi-dung",
      "/quan-ly/san-pham",
      "/quan-ly/tu-vung",
      "/quan-ly/khoa-hoc-hoc-vien",
      "/quan-ly/bai-hoc",
      "/quan-ly/don-hang",
      "/quan-ly/de-thi-thu",
      "/quan-ly/noi-dung-ai",
    ],
    items: [
      {
        label: "Khóa học",
        description: "Quản lý danh sách khóa học, giá, trạng thái xuất bản và lesson preview.",
        href: "/quan-ly/khoa-hoc",
      },
      {
        label: "Người dùng",
        description: "Quản lý tài khoản, hồ sơ học viên và trạng thái hoạt động.",
        href: "/quan-ly/nguoi-dung",
      },
      {
        label: "Sản phẩm",
        description: "Quản lý danh mục sản phẩm, nhóm khóa học và thứ tự hiển thị.",
        href: "/quan-ly/san-pham",
      },
      {
        label: "Từ vựng",
        description: "Quản lý kho từ vựng, cấp độ, ví dụ và chất lượng dữ liệu.",
        href: "/quan-ly/tu-vung",
      },
      {
        label: "Khóa học học viên",
        description: "Theo dõi enrollment, tiến độ học và trạng thái hoàn thành.",
        href: "/quan-ly/khoa-hoc-hoc-vien",
      },
      {
        label: "Đơn hàng",
        description: "Theo dõi course order, transaction VNPAY và callback thanh toán.",
        href: "/quan-ly/don-hang",
      },
      {
        label: "Đề thi thử",
        description: "Quản lý đề, cấu trúc phần thi, số câu và trạng thái phát hành.",
        href: "/quan-ly/de-thi-thu",
      },
      {
        label: "Nội dung AI",
        description: "Quản lý profile tính cách AI, prompt hệ thống và kịch bản luyện nói.",
        href: "/quan-ly/noi-dung-ai",
      },
    ],
  },
  {
    id: "bao-cao",
    label: "Báo cáo",
    activePrefixes: ["/quan-ly/bao-cao"],
    items: [
      {
        label: "Tổng quan báo cáo",
        description: "Tổng hợp card và toàn bộ section báo cáo vận hành.",
        href: "/quan-ly/bao-cao",
      },
      {
        label: "Báo cáo doanh thu",
        description: "Tập trung vào đơn paid, doanh thu theo kỳ và top khóa học bán chạy.",
        href: "/quan-ly/bao-cao?section=revenue-summary",
      },
      {
        label: "Xuất bản khóa học",
        description: "Báo cáo tình trạng publish, draft và chất lượng dữ liệu khóa học.",
        href: "/quan-ly/bao-cao?section=course-publication",
      },
      {
        label: "Tiến độ học tập",
        description: "Theo dõi enrollment, completion rate và điểm nghẽn học tập.",
        href: "/quan-ly/bao-cao?section=user-course-progress",
      },
      {
        label: "Đề thi thử",
        description: "Phân tích lượt thi, điểm trung bình và các phần có tỷ lệ sai cao.",
        href: "/quan-ly/bao-cao?section=mock-exam-performance",
      },
    ],
  },
  {
    id: "thong-ke",
    label: "Thống kê",
    activePrefixes: ["/quan-ly/thong-ke"],
    items: [
      {
        label: "Tổng quan thống kê",
        description: "Toàn bộ KPI tổng hợp từ backend admin và giao diện điều hành.",
        href: "/quan-ly/thong-ke",
      },
      {
        label: "User active",
        description: "Tỷ lệ tài khoản đang hoạt động và đà tăng user mới.",
        href: "/quan-ly/thong-ke?focus=active-user-rate",
      },
      {
        label: "Doanh thu thanh toán",
        description: "KPI đơn paid, failed rate và xu hướng doanh thu theo thời gian.",
        href: "/quan-ly/thong-ke?focus=paid-order-rate",
      },
      {
        label: "Hoàn thành khóa học",
        description: "Tỷ lệ completed, progress trung bình và khóa học có tiến độ tốt.",
        href: "/quan-ly/thong-ke?focus=course-completion-rate",
      },
      {
        label: "Sử dụng AI",
        description: "Theo dõi mức dùng AI speaking, profile AI phổ biến và thời lượng luyện nói.",
        href: "/quan-ly/thong-ke?focus=ai-speaking-usage",
      },
    ],
  },
];

function ChevronDownIcon({ open = false }: { open?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-3.5 w-3.5 transition ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5.5 7.75 10 12.25l4.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="11" cy="11" r="6.25" />
      <path d="m16 16 4 4" strokeLinecap="round" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="4" y="4" width="6" height="6" rx="1.25" />
      <rect x="14" y="4" width="6" height="6" rx="1.25" />
      <rect x="4" y="14" width="6" height="6" rx="1.25" />
      <rect x="14" y="14" width="6" height="6" rx="1.25" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4.5 19.5h15" strokeLinecap="round" />
      <path d="M7.5 16V9.5M12 16V5.5M16.5 16v-7" strokeLinecap="round" />
    </svg>
  );
}

function BarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5 19.5V10m7 9.5V5m7 14.5v-7" strokeLinecap="round" />
    </svg>
  );
}

const menuIcons = {
  "quan-ly": <GridIcon />,
  "bao-cao": <ChartIcon />,
  "thong-ke": <BarIcon />,
};

function isMenuActive(pathname: string, menu: ManagementMenu) {
  if (menu.id === "quan-ly" && pathname === "/quan-ly") {
    return true;
  }

  return menu.activePrefixes.some((prefix) => pathname.startsWith(prefix) && !(menu.id === "quan-ly" && (pathname.startsWith("/quan-ly/bao-cao") || pathname.startsWith("/quan-ly/thong-ke"))));
}

export function ManagementNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target)) {
        setOpenMenuId(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenuId(null);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleMenuItemClick = (href: string) => {
    setOpenMenuId(null);
    router.push(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-700 bg-[#2f9e44] text-white shadow-[0_10px_30px_rgba(22,101,52,0.22)]">
      <div ref={rootRef} className="mx-auto flex max-w-[1600px] items-center gap-3 px-4 py-3 sm:px-6">
        <Link href="/quan-ly" className="flex shrink-0 items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-white/95 shadow-sm">
            <Image src={owlMascot} alt="Gammar manager logo" width={40} height={40} className="h-9 w-9 object-cover" />
          </div>
          <div className="leading-none">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-100">Gammar</p>
            <p className="mt-1 text-[18px] font-black tracking-tight text-white">Admin</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-3 lg:flex">
          {managementMenus.map((menu) => {
            const open = openMenuId === menu.id;
            const active = isMenuActive(pathname, menu);

            return (
              <div key={menu.id} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenMenuId((current) => (current === menu.id ? null : menu.id))}
                  className={`flex items-center gap-2 rounded-2xl px-5 py-3 text-[15px] font-bold transition ${
                    open || active ? "bg-white/14 text-white" : "text-emerald-50 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="text-emerald-100">{menuIcons[menu.id as keyof typeof menuIcons]}</span>
                  <span>{menu.label}</span>
                  <span className="text-emerald-100/90">
                    <ChevronDownIcon open={open} />
                  </span>
                </button>

                {open ? (
                  <div className="absolute left-0 top-[calc(100%+10px)] z-30 w-[360px] rounded-2xl border border-emerald-100 bg-white p-3 text-slate-900 shadow-[0_20px_48px_rgba(15,23,42,0.18)]">
                    <div className="space-y-1">
                      {menu.items.map((item) => (
                        <button
                          key={`${menu.id}-${item.href}`}
                          type="button"
                          onClick={() => handleMenuItemClick(item.href)}
                          className="block w-full rounded-xl px-4 py-3 text-left transition hover:bg-emerald-50"
                        >
                          <p className="text-sm font-bold text-slate-900">{item.label}</p>
                          <p className="mt-1 text-xs leading-5 text-slate-500">{item.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="hidden min-w-0 flex-1 items-center justify-center xl:flex">
          <div className="w-full max-w-[760px] rounded-full border border-white/20 bg-white px-6 py-2 text-center text-[14px] font-semibold uppercase tracking-[0.08em] text-slate-700 shadow-inner">
            Không gian vận hành quản lý, thống kê và báo cáo của Gammar
          </div>
        </div>

        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/14"
            aria-label="Tìm kiếm"
          >
            <SearchIcon />
          </button>

          <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-right leading-tight">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-100">Tài khoản</p>
            <p className="text-sm font-bold text-white">Tài khoản Admin</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-3 lg:hidden sm:px-6">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-2">
          {managementMenus.map((menu) => {
            const open = openMenuId === menu.id;
            const active = isMenuActive(pathname, menu);

            return (
              <div key={menu.id} className="rounded-2xl bg-white/8">
                <button
                  type="button"
                  onClick={() => setOpenMenuId((current) => (current === menu.id ? null : menu.id))}
                  className={`flex w-full items-center gap-2 rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${
                    open || active ? "bg-white/14 text-white" : "text-white"
                  }`}
                >
                  <span>{menuIcons[menu.id as keyof typeof menuIcons]}</span>
                  <span>{menu.label}</span>
                  <span className="ml-auto">
                    <ChevronDownIcon open={open} />
                  </span>
                </button>

                {open ? (
                  <div className="space-y-1 px-2 pb-2">
                    {menu.items.map((item) => (
                      <button
                        key={`${menu.id}-${item.href}`}
                        type="button"
                        onClick={() => handleMenuItemClick(item.href)}
                        className="block w-full rounded-xl bg-white px-4 py-3 text-left transition hover:bg-emerald-50"
                      >
                        <p className="text-sm font-bold text-slate-900">{item.label}</p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">{item.description}</p>
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </header>
  );
}
