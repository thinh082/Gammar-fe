"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { flushSync } from "react-dom";
import { useEffect, useRef, useState, type ReactNode } from "react";
import owlMascot from "../../../../assets/ChatGPT Image 21_47_43 8 thg 6, 2026.png";
import { AuthModal } from "@/features/auth/components/AuthModal";
import { ChangePasswordModal } from "@/features/auth/components/ChangePasswordModal";
import { useAuth } from "@/lib/auth-context";
import { showToast } from "@/shared/lib/toast-events";

const aboutMenu = [
  { label: "V\u1ec1 Gammar", desc: "L\u1ecbch s\u1eed h\u00ecnh th\u00e0nh v\u00e0 ph\u00e1t tri\u1ec3n", href: "#about" },
  { label: "C\u1ed9ng \u0111\u1ed3ng", desc: "", href: "#community" },
  { label: "Gammar Japan", desc: "Homepage ch\u00ednh th\u1ee9c t\u1ea1i Nh\u1eadt B\u1ea3n", href: "#gammar-japan" },
  { label: "Tin t\u1ee9c", desc: "C\u1eadp nh\u1eadt tin t\u1ee9c v\u00e0 ki\u1ebfn th\u1ee9c ti\u1ebfng Nh\u1eadt", href: "#news" },
  { label: "Gi\u00e1o vi\u00ean", desc: "\u0110\u1ed9i ng\u0169 gi\u00e1o vi\u00ean c\u1ee7a Gammar", href: "#teachers" },
  { label: "Review Gammar", desc: "Chia s\u1ebb c\u1ee7a h\u1ecdc vi\u00ean v\u1ec1 kh\u00f3a h\u1ecdc", href: "#reviews" },
  { label: "Tuy\u1ec3n d\u1ee5ng", desc: "Trang tuy\u1ec3n d\u1ee5ng Gammar", href: "#jobs" },
];

const navItems = [
  { label: "Luyện tập với AI", href: "/luyen-tap-ai" },
  { label: "Kh\u00f3a h\u1ecdc", href: "/khoa-hoc" },
  { label: "Kho t\u1eeb v\u1ef1ng", href: "/kho-tu-vung" },
  { label: "Thi thử", href: "/thi-thu" },
];

const jlptWebLinks = [
  { label: "Gungun N5", href: "/khoa-hoc/khoa-jlpt-n5" },
  { label: "Gungun N4", href: "/khoa-hoc/khoa-jlpt-n4" },
  { label: "Gungun N3", href: "/khoa-hoc/khoa-jlpt-n3" },
  { label: "Gungun N2", href: "/khoa-hoc/khoa-jlpt-n2" },
  { label: "Gungun N1", href: "/khoa-hoc/khoa-jlpt-n1" },
];

const footerAboutLinks = [
  "V\u1ec1 ch\u00fang t\u00f4i",
  "Ch\u00ednh s\u00e1ch \u0111\u1ed5i tr\u1ea3",
  "Ch\u00ednh s\u00e1ch gia h\u1ea1n",
  "\u0110i\u1ec1u kho\u1ea3n s\u1eed d\u1ee5ng",
  "Ch\u00ednh s\u00e1ch b\u1ea3o m\u1eadt",
  "Tuy\u1ec3n d\u1ee5ng",
];

const footerFanpages = [
  "Gammar Academy",
  "Nh\u1eadt ng\u1eef Gammar",
  "Luy\u1ec7n thi JLPT",
  "C\u1ed9ng \u0111\u1ed3ng h\u1ecdc vi\u00ean",
];

const footerSocials = ["f", "yt", "ig", "zl", "ln", "tt"];

const footerCampuses = [
  {
    name: "Tr\u1ee5 s\u1edf",
    address: "S\u1ed1 49 Galaxy 3, V\u1ea1n Ph\u00fac, H\u00e0 \u0110\u00f4ng, H\u00e0 N\u1ed9i.",
    phone: "(+84) 336 283 595",
  },
  {
    name: "C\u01a1 s\u1edf 2",
    address: "S\u1ed1 03 VNT Tower, Nguy\u1ec5n Tr\u00e3i, Thanh Xu\u00e2n, H\u00e0 N\u1ed9i.",
    phone: "(+84) 969 856 116",
  },
  {
    name: "C\u01a1 s\u1edf 3",
    address: "S\u1ed1 457 Ho\u00e0ng Qu\u1ed1c Vi\u1ec7t, C\u1ed5 Nhu\u1ebf, B\u1eafc T\u1eeb Li\u00eam, H\u00e0 N\u1ed9i.",
    phone: "(+84) 833 532 039",
  },
  {
    name: "C\u01a1 s\u1edf 4",
    address: "S\u1ed1 32 \u0110\u01b0\u1eddng s\u1ed1 2, P10, Q.G\u00f2 V\u1ea5p, TP.H\u1ed3 Ch\u00ed Minh.",
    phone: "(+84) 988 938 364",
  },
];

const footerContactStats = [
  "Th\u1ee9 2-6: 7h00 - 21h00",
  "Th\u1ee9 7: 8h00 - 15h00",
  "Email: cskh@gammar.vn",
  "Online: +84.981.060.702",
];

type PublicSiteLayoutProps = {
  children: ReactNode;
};

type AccountMenuItem = {
  label: string;
  icon: ReactNode;
  action: () => void;
};

function isInternalRoute(href: string) {
  return href.startsWith("/");
}

function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5.5 18.25l-1.75 1.5V6.75A2.75 2.75 0 016.5 4h11a2.75 2.75 0 012.75 2.75v7.5A2.75 2.75 0 0117.5 17H8.75l-3.25 1.25z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 9.25h8M8 12.75h5" strokeLinecap="round" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M15.5 17H6.5l1.25-1.25c.33-.33.5-.78.5-1.25v-3a4.75 4.75 0 119.5 0v3c0 .47.17.92.5 1.25L19.5 17h-4z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10.25 19a1.75 1.75 0 003.5 0" strokeLinecap="round" />
    </svg>
  );
}

function AvatarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="8.5" r="3.25" />
      <path d="M6.5 18a5.5 5.5 0 0111 0" strokeLinecap="round" />
    </svg>
  );
}

function DotIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <circle cx="12" cy="12" r="3.6" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6.5 6.5l2.1 2.1M15.4 15.4l2.1 2.1M17.5 6.5l-2.1 2.1M8.6 15.4l-2.1 2.1" strokeLinecap="round" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 5.5h9.5a2.5 2.5 0 012.5 2.5v10.5H9a3 3 0 00-3 3V5.5z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 5.5V22" strokeLinecap="round" />
    </svg>
  );
}

function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M8 4.5h8v3.75A4 4 0 0112 12.25 4 4 0 018 8.25V4.5z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 6.5H5.75A1.75 1.75 0 004 8.25 3.75 3.75 0 007.75 12" strokeLinecap="round" />
      <path d="M16 6.5h2.25A1.75 1.75 0 0120 8.25 3.75 3.75 0 0116.25 12" strokeLinecap="round" />
      <path d="M12 12.25v4M9.5 19.5h5" strokeLinecap="round" />
    </svg>
  );
}

function CardIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="M3.5 10h17M7.5 14.5h3" strokeLinecap="round" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 4l6 2.5v4.75c0 4.1-2.5 7.1-6 8.75-3.5-1.65-6-4.65-6-8.75V6.5L12 4z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="5.5" y="10.5" width="13" height="9" rx="2.5" />
      <path d="M8.5 10.5v-2a3.5 3.5 0 017 0v2" strokeLinecap="round" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14.25 7.25l4.5 4.75-4.5 4.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.5 12H9" strokeLinecap="round" />
      <path d="M10 5.75H6.5a2.25 2.25 0 00-2.25 2.25v8a2.25 2.25 0 002.25 2.25H10" strokeLinecap="round" />
    </svg>
  );
}

export function PublicSiteLayout({ children }: PublicSiteLayoutProps) {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [jlptMenuOpen, setJlptMenuOpen] = useState(false);
  const [manualAuthOpen, setManualAuthOpen] = useState(false);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [notifMenuOpen, setNotifMenuOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement | null>(null);
  const jlptMenuRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { auth, logout } = useAuth();
  const queryAuthOpen = searchParams.get("auth") === "open";
  const authOpen = manualAuthOpen || queryAuthOpen;

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;

      if (!aboutRef.current?.contains(target)) {
        setAboutOpen(false);
      }

      if (!jlptMenuRef.current?.contains(target)) {
        setJlptMenuOpen(false);
      }

      if (!(target instanceof Element) || !target.closest("[data-account-menu-root='true']")) {
        setAccountMenuOpen(false);
        setNotifMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAboutOpen(false);
        setJlptMenuOpen(false);
        setAccountMenuOpen(false);
        setNotifMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const openAuth = () => {
    setManualAuthOpen(true);
  };

  const closeAuth = () => {
    setManualAuthOpen(false);
    if (queryAuthOpen) {
      router.replace("/");
    }
  };

  const handleLogout = () => {
    flushSync(() => {
      logout();
    });
    setAccountMenuOpen(false);
    setManualAuthOpen(false);
    showToast("success", "Đã đăng xuất");
  };

  const openProfilePage = () => {
    router.push("/dashboard/profile");
  };

  const openMyCoursesPage = () => {
    router.push("/dashboard/profile#my-courses");
  };

  const openPaymentHistoryPage = () => {
    router.push("/dashboard/profile#payment-history");
  };

  const showDashboardRemovedToast = () => {
    showToast("warning", "Khu vực dashboard đã được gỡ bỏ.");
  };

  const accountMenuItems: AccountMenuItem[] = [
    { label: "Thông tin cá nhân", icon: <DotIcon />, action: openProfilePage },
    { label: "Khóa học của tôi", icon: <SparkleIcon />, action: openMyCoursesPage },
    { label: "Sự tiến bộ của tôi", icon: <BookIcon />, action: showDashboardRemovedToast },
    { label: "Thành tích", icon: <TrophyIcon />, action: () => showToast("warning", "Mục thành tích sẽ được hoàn thiện sau") },
    { label: "Lịch sử thanh toán", icon: <CardIcon />, action: openPaymentHistoryPage },
    { label: "Chính sách gia hạn", icon: <ShieldIcon />, action: () => showToast("warning", "Mục chính sách gia hạn chưa được bật") },
    { label: "Thay đổi mật khẩu", icon: <LockIcon />, action: () => setChangePasswordOpen(true) },
    { label: "Đăng xuất", icon: <LogoutIcon />, action: handleLogout },
  ];

  const renderAccountActions = () => auth ? (
    <div className="relative flex items-center gap-3" data-account-menu-root="true">
      <button
        type="button"
        onClick={() => showToast("success", "Tính năng trò chuyện trực tiếp với tư vấn viên")}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/20 text-white transition hover:bg-white/28"
        title="Tin nhắn"
      >
        <MessageIcon />
      </button>

      <button
        type="button"
        onClick={() => setNotifMenuOpen((prev) => !prev)}
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/20 text-white transition hover:bg-white/28"
        title="Thông báo hệ thống"
      >
        <BellIcon />
        <span className="absolute right-1 top-1 flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </span>
      </button>

      <button
        type="button"
        onClick={() => setAccountMenuOpen((prev) => !prev)}
        className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#f2f4f7] text-slate-500 shadow-sm transition hover:brightness-95"
      >
        <AvatarIcon />
      </button>

      {/* Notification Dropdown */}
      {notifMenuOpen ? (
        <div className="absolute right-12 top-[calc(100%+14px)] z-40 w-[320px] overflow-hidden rounded-[14px] bg-white shadow-[0_16px_36px_rgba(15,23,42,0.18)] ring-1 ring-slate-200">
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-3">
            <span className="text-[14px] font-bold text-slate-900">Thông báo hệ thống</span>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
              3 mới
            </span>
          </div>

          <div className="divide-y divide-slate-100 max-h-[300px] overflow-y-auto">
            <div className="p-3 hover:bg-slate-50 transition cursor-pointer">
              <p className="text-[13px] font-bold text-slate-800">🎉 Chào mừng bạn đến với Gammar AI!</p>
              <p className="mt-1 text-[12px] text-slate-500">Khám phá các khóa học JLPT và bài luyện nói AI ngay hôm nay.</p>
              <span className="mt-1.5 block text-[10px] text-emerald-600 font-semibold">Vừa xong</span>
            </div>

            <div className="p-3 hover:bg-slate-50 transition cursor-pointer">
              <p className="text-[13px] font-bold text-slate-800">📝 Lịch thi thử JLPT đợt mới</p>
              <p className="mt-1 text-[12px] text-slate-500">Phòng thi thử JLPT N5-N1 đã mở từ Thứ 2 đến Chủ nhật.</p>
              <span className="mt-1.5 block text-[10px] text-slate-400">2 giờ trước</span>
            </div>

            <div className="p-3 hover:bg-slate-50 transition cursor-pointer">
              <p className="text-[13px] font-bold text-slate-800">🎁 Ưu đãi học viên mới</p>
              <p className="mt-1 text-[12px] text-slate-500">Nhận quà tặng bộ từ vựng và tài nguyên học miễn phí.</p>
              <span className="mt-1.5 block text-[10px] text-slate-400">Hôm qua</span>
            </div>
          </div>

          <div className="border-t border-slate-100 bg-slate-50 p-2 text-center">
            <button
              type="button"
              onClick={() => {
                setNotifMenuOpen(false);
                showToast("success", "Đã đánh dấu đọc tất cả thông báo");
              }}
              className="text-[12px] font-bold text-emerald-700 hover:text-emerald-800"
            >
              Đánh dấu đã đọc tất cả
            </button>
          </div>
        </div>
      ) : null}

      {/* Account Menu Dropdown */}
      {accountMenuOpen ? (
        <div className="absolute right-0 top-[calc(100%+14px)] z-30 w-[244px] rounded-[10px] bg-white p-3 shadow-[0_14px_32px_rgba(15,23,42,0.18)] ring-1 ring-slate-200">
          <div className="absolute -top-2 right-4 h-4 w-4 rotate-45 rounded-[2px] bg-white ring-1 ring-slate-200" />
          <div className="relative z-10 space-y-1">
            {accountMenuItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  item.action();
                  if (item.label !== "Đăng xuất") {
                    setAccountMenuOpen(false);
                  }
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-[14px] font-medium text-slate-700 transition hover:bg-slate-50 hover:text-emerald-800"
              >
                <span className="text-[#0a5a52]">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  ) : (
    <button
      type="button"
      onClick={openAuth}
      className="rounded-full border-2 border-white bg-[#ff7a1a] px-5 py-2.5 text-[14px] font-black uppercase tracking-[0.04em] text-white shadow-sm transition hover:brightness-105"
    >
      {"\u0110\u0103ng nh\u1eadp / \u0110\u0103ng k\u00fd"}
    </button>
  );

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-emerald-400/30 bg-[#57cd58] shadow-[0_8px_24px_rgba(87,205,88,0.16)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-white/80 bg-white shadow-sm">
                <Image src={owlMascot} alt="Gammar owl logo" width={40} height={40} className="h-9 w-9 object-cover" />
              </div>
            </Link>

            <nav className="ml-6 hidden items-center gap-5 lg:flex">
              <div ref={aboutRef} className="relative">
                <button
                  type="button"
                  onClick={() => setAboutOpen((prev) => !prev)}
                  className="inline-flex rounded-lg bg-[#3eaf4d] px-3.5 py-2.5 text-[18px] font-bold text-white transition hover:bg-[#359944]"
                >
                  {"V\u1ec1 Gammar"}
                </button>

                {aboutOpen ? (
                  <div className="absolute left-0 top-full z-20 mt-5 w-[250px]">
                    <div className="rounded-[18px] bg-[#57cd58] p-6 shadow-[0_16px_32px_rgba(53,153,68,0.20)]">
                      <div className="space-y-5">
                        {aboutMenu.map((item) => (
                          <a key={item.label} href={item.href} onClick={() => setAboutOpen(false)} className="block text-white">
                            <p className="text-[14px] font-bold uppercase leading-none">{item.label}</p>
                            {item.desc ? <p className="mt-1 text-[13px] leading-5 text-white/95">{item.desc}</p> : null}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>

              <div ref={jlptMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setJlptMenuOpen((prev) => !prev)}
                  className="nav-jlpt-trigger inline-flex items-center text-white transition hover:text-emerald-100"
                >
                  JLPT
                </button>

                {jlptMenuOpen ? (
                  <div className="absolute left-0 top-full z-20 mt-5 w-[560px]">
                    <div className="rounded-[28px] bg-[#57cd58] p-6 shadow-[0_18px_36px_rgba(53,153,68,0.24)]">
                      <div className="grid grid-cols-[240px_minmax(0,1fr)] gap-6">
                        <div className="border-r border-white/45 pr-6">
                          <div className="inline-flex rounded-[18px] bg-[#0f5252] px-5 py-4 text-[18px] font-black uppercase text-white">
                            Học qua web
                          </div>
                        </div>

                        <div className="space-y-4 pt-1">
                          {jlptWebLinks.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setJlptMenuOpen(false)}
                              className="block text-[18px] font-black text-white transition hover:translate-x-1"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>

              {navItems.map((item) => (
                isInternalRoute(item.href) ? (
                  <Link key={item.label} href={item.href} className="text-[18px] font-bold text-white transition hover:text-emerald-100">
                    {item.label}
                  </Link>
                ) : (
                  <a key={item.label} href={item.href} className="text-[18px] font-bold text-white transition hover:text-emerald-100">
                    {item.label}
                  </a>
                )
              ))}
            </nav>
          </div>

          {renderAccountActions()}
        </div>

        <nav className="border-t border-white/15 px-4 py-2.5 lg:hidden sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4">
            <div className="w-full">
              <button
                type="button"
                onClick={() => setAboutOpen((prev) => !prev)}
                className="rounded-lg bg-[#3eaf4d] px-3 py-2 text-[18px] font-bold text-white transition hover:bg-[#359944]"
              >
                {"V\u1ec1 Gammar"}
              </button>

              {aboutOpen ? (
                <div className="mt-3 rounded-[18px] bg-[#57cd58] p-5 shadow-[0_16px_32px_rgba(53,153,68,0.20)]">
                  <div className="space-y-4">
                    {aboutMenu.map((item) => (
                      <a key={item.label} href={item.href} onClick={() => setAboutOpen(false)} className="block text-white">
                        <p className="text-[14px] font-bold uppercase leading-none">{item.label}</p>
                        {item.desc ? <p className="mt-1 text-[13px] leading-5 text-white/95">{item.desc}</p> : null}
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="w-full">
              <button
                type="button"
                onClick={() => setJlptMenuOpen((prev) => !prev)}
                className="nav-jlpt-trigger inline-flex items-center text-white transition hover:text-emerald-100"
              >
                JLPT
              </button>

              {jlptMenuOpen ? (
                <div className="mt-3 rounded-[18px] bg-[#57cd58] p-5 shadow-[0_16px_32px_rgba(53,153,68,0.20)]">
                  <div className="inline-flex rounded-[16px] bg-[#0f5252] px-4 py-3 text-[15px] font-black uppercase text-white">
                    Học qua web
                  </div>
                  <div className="mt-4 space-y-3">
                    {jlptWebLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setJlptMenuOpen(false)}
                        className="block text-[17px] font-black text-white transition hover:translate-x-1"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {navItems.map((item) => (
              isInternalRoute(item.href) ? (
                <Link key={item.label} href={item.href} className="text-[18px] font-bold text-white transition hover:text-emerald-100">
                  {item.label}
                </Link>
              ) : (
                <a key={item.label} href={item.href} className="text-[18px] font-bold text-white transition hover:text-emerald-100">
                  {item.label}
                </a>
              )
            ))}

            {renderAccountActions()}
          </div>
        </nav>
      </header>

      {children}

      <footer className="relative mt-4 bg-[#0f5450] text-white">
        <div className="absolute left-1/2 top-0 h-16 w-16 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 border-white bg-white shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
          <Image src={owlMascot} alt="Gammar logo" className="h-full w-full object-cover" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-6 lg:px-8">
          <div className="grid gap-8 border-b border-white/30 pb-7 lg:grid-cols-[2fr_2fr_2fr]">
            <div>
              <h4 className="text-[14px] font-black uppercase">{"V\u1ec1 Gammar"}</h4>
              <div className="mt-4 grid gap-x-6 gap-y-3 border-t border-white/30 pt-4 sm:grid-cols-2">
                {footerAboutLinks.map((item) => (
                  <a key={item} href="#" className="text-[14px] text-white/95 transition hover:text-[#9ff0c8]">
                    {item}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[14px] font-black uppercase">Fanpage</h4>
              <div className="mt-4 grid gap-x-6 gap-y-3 border-t border-white/30 pt-4 sm:grid-cols-2">
                {footerFanpages.map((item) => (
                  <a key={item} href="#" className="text-[14px] text-white/95 transition hover:text-[#9ff0c8]">
                    {item}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[14px] font-black uppercase">Social</h4>
              <div className="mt-4 border-t border-white/30 pt-4">
                <div className="flex flex-wrap gap-3">
                  {footerSocials.map((item) => (
                    <a
                      key={item}
                      href="#"
                      className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-white text-[14px] font-black uppercase text-[#0f5450] transition hover:-translate-y-0.5"
                    >
                      {item}
                    </a>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="#"
                    className="rounded-[10px] border border-white/35 bg-white/10 px-4 py-2 text-[13px] font-bold text-white transition hover:bg-white/15"
                  >
                    Download on the App Store
                  </a>
                  <a
                    href="#"
                    className="rounded-[10px] border border-white/35 bg-white/10 px-4 py-2 text-[13px] font-bold text-white transition hover:bg-white/15"
                  >
                    Get it on Google Play
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5 border-b border-white/30 py-6 md:grid-cols-2 xl:grid-cols-4">
            {footerCampuses.map((campus) => (
              <div key={campus.name}>
                <p className="text-[14px] font-black">
                  {campus.name}: <span className="font-semibold">{campus.address}</span>
                </p>
                <p className="mt-4 text-[14px] font-black">{campus.phone}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 py-5 sm:grid-cols-2 xl:grid-cols-4">
            {footerContactStats.map((item) => (
              <p key={item} className="text-[14px] font-black">
                {item}
              </p>
            ))}
          </div>
        </div>
      </footer>

      <AuthModal open={authOpen} onClose={closeAuth} />
      <ChangePasswordModal open={changePasswordOpen} onClose={() => setChangePasswordOpen(false)} />
    </>
  );
}


