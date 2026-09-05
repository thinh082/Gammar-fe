"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { profileMenuItems, profilePreviewFallback } from "@/features/profile/constants/profile-preview";
import {
  getProfile,
  getUserCourseLessonProgressSummary,
  getUserCourseOrders,
  getUserCourses,
  updateProfile,
  uploadProfileAvatar,
  getCharacters,
  getUserProgress,
} from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import type {
  AuthResponse,
  CourseOrderStatusResponse,
  ProfileResponse,
  UpdateProfileRequest,
  UserCourseLessonProgressSummaryResponse,
  UserCourseResponse,
  ProfileCharacterDto,
  UserProgressDetailResponse,
} from "@/shared/types/api";
import { showToast } from "@/shared/lib/toast-events";
import {
  getUserNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  type NotificationItem,
} from "@/services/api/notifications";

function AvatarPlaceholderIcon() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full text-[#b3b3b3]" fill="currentColor" aria-hidden="true">
      <circle cx="100" cy="66" r="34" />
      <path d="M100 108c-32.58 0-59 26.42-59 59v9h118v-9c0-32.58-26.42-59-59-59z" />
    </svg>
  );
}

function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M7.25 8.25h9.5a2.5 2.5 0 012.5 2.5v5a2.5 2.5 0 01-2.5 2.5h-9.5a2.5 2.5 0 01-2.5-2.5v-5a2.5 2.5 0 012.5-2.5z" />
      <path d="M9 8.25l1.05-1.5h3.9L15 8.25" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="13" r="2.75" />
    </svg>
  );
}

function ProfileMenuIcon({ id, active }: { id: string; active: boolean }) {
  const color = active ? "#44b649" : "#9ca3af";

  if (id === "personal-info") {
    return (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="8" r="3" />
        <path d="M6.5 18a5.5 5.5 0 0111 0" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === "notifications") {
    return (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
        <path d="M15.5 17H6.5l1.25-1.25c.33-.33.5-.78.5-1.25v-3a4.75 4.75 0 119.5 0v3c0 .47.17.92.5 1.25L19.5 17h-4z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.25 19a1.75 1.75 0 003.5 0" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === "courses") {
    return (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
        <rect x="5" y="4.5" width="14" height="15" rx="2" />
        <path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === "progress") {
    return (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
        <path d="M7.5 6.5h9M6.5 18.5h11M8.5 18.5V9.75M12 18.5V5.5M15.5 18.5v-6.25" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === "achievements") {
    return (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill={color} aria-hidden="true">
        <path d="M12 3.5l2.47 5.01 5.53.8-4 3.9.95 5.51L12 16.15 7.05 18.72 8 13.21 4 9.31l5.53-.8L12 3.5z" />
      </svg>
    );
  }

  if (id === "billing") {
    return (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
        <rect x="4.5" y="6.5" width="15" height="11" rx="2" />
        <path d="M4.5 10h15" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === "activation") {
    return (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
        <path d="M7 7h10M9 11h8M11 15h6M5.5 4.5h13a2 2 0 012 2v11a2 2 0 01-2 2h-13a2 2 0 01-2-2v-11a2 2 0 012-2z" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
      <path d="M14.25 7.25l4.5 4.75-4.5 4.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.5 12H9M10 5.75H6.5a2.25 2.25 0 00-2.25 2.25v8a2.25 2.25 0 002.25 2.25H10" strokeLinecap="round" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#d1d5db]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="6.25" y="10.25" width="11.5" height="8.5" rx="2.25" />
      <path d="M9 10.25V8.75a3 3 0 116 0v1.5" strokeLinecap="round" />
    </svg>
  );
}

function GoogleBadge() {
  return (
    <span className="inline-flex h-5 w-5 items-center justify-center rounded-[4px] bg-[#b86a7b] text-[11px] font-bold text-white">
      G
    </span>
  );
}

function formatValue(value: string | null | undefined) {
  return value && value.trim().length > 0 ? value : "Chưa có thông tin";
}

function formatDate(value?: string | null) {
  if (!value) {
    return "Chưa cập nhật";
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return "Chưa cập nhật";
  }

  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(parsed);
}

function formatDateTime(value?: string | null) {
  if (!value) {
    return "Chưa cập nhật";
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return "Chưa cập nhật";
  }

  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(parsed);
}

function formatCurrency(value: number, currency: string) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

function normalizeProgressPercent(value: number) {
  return Math.round(Math.min(Math.max(value, 0), 100) * 100) / 100;
}

function getCertificateTone(levelCode?: string | null) {
  const normalized = levelCode?.trim().toUpperCase();

  if (normalized === "N5") {
    return {
      badge: "bg-[#effad9] text-[#5f9d16]",
      border: "border-[#d9ecb3]",
      panel: "from-[#fbfff3] via-[#f6ffe9] to-[#eefad7]",
      ribbon: "from-[#8fc61f] to-[#5dad2b]",
    };
  }

  if (normalized === "N4") {
    return {
      badge: "bg-[#e8fbfd] text-[#158698]",
      border: "border-[#bbeaf0]",
      panel: "from-[#f3feff] via-[#ecfdff] to-[#def8fb]",
      ribbon: "from-[#13a7b5] to-[#0b8995]",
    };
  }

  if (normalized === "N3") {
    return {
      badge: "bg-[#f3ebff] text-[#7b4aa7]",
      border: "border-[#dec9ff]",
      panel: "from-[#fdf9ff] via-[#f8f3ff] to-[#f0e6ff]",
      ribbon: "from-[#8d5ec0] to-[#7244a0]",
    };
  }

  if (normalized === "N2") {
    return {
      badge: "bg-[#fff0f7] text-[#c2286e]",
      border: "border-[#f6c0d9]",
      panel: "from-[#fff9fc] via-[#fff2f8] to-[#fde5f1]",
      ribbon: "from-[#e62b7d] to-[#be1e66]",
    };
  }

  if (normalized === "N1") {
    return {
      badge: "bg-[#fff0f0] text-[#c63737]",
      border: "border-[#f5c0c0]",
      panel: "from-[#fff9f9] via-[#fff3f3] to-[#ffe3e3]",
      ribbon: "from-[#d72638] to-[#b51e2f]",
    };
  }

  return {
    badge: "bg-[#eef5ff] text-[#335c99]",
    border: "border-[#d7e5ff]",
    panel: "from-[#fbfdff] via-[#f4f8ff] to-[#edf4ff]",
    ribbon: "from-[#4e8df5] to-[#2b6dd8]",
  };
}

function buildCertificateCode(levelCode: string | null | undefined, courseId: string) {
  const normalized = levelCode?.trim().toUpperCase() || "COURSE";
  return `CERT-${normalized}-${courseId}`;
}

function getCourseStatusMeta(status: string) {
  const normalized = status.trim().toLowerCase();

  if (normalized === "completed") {
    return {
      label: "Hoàn thành",
      className: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    };
  }

  if (normalized === "active" || normalized === "enrolled") {
    return {
      label: "Đang học",
      className: "bg-[#edf9e8] text-[#2d7a25] ring-[#b9e39b]",
    };
  }

  if (normalized === "expired") {
    return {
      label: "Đã hết hạn",
      className: "bg-amber-50 text-amber-700 ring-amber-200",
    };
  }

  return {
    label: status,
    className: "bg-slate-100 text-slate-700 ring-slate-200",
  };
}

function getOrderStatusMeta(status: string) {
  const normalized = status.trim().toLowerCase();

  if (normalized === "paid") {
    return {
      label: "Thành công",
      className: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    };
  }

  if (normalized === "pending") {
    return {
      label: "Đang chờ",
      className: "bg-amber-50 text-amber-700 ring-amber-200",
    };
  }

  if (normalized === "cancelled") {
    return {
      label: "Đã hủy",
      className: "bg-slate-100 text-slate-700 ring-slate-200",
    };
  }

  if (normalized === "failed") {
    return {
      label: "Thất bại",
      className: "bg-rose-50 text-rose-700 ring-rose-200",
    };
  }

  if (normalized === "expired") {
    return {
      label: "Hết hạn",
      className: "bg-orange-50 text-orange-700 ring-orange-200",
    };
  }

  return {
    label: status,
    className: "bg-slate-100 text-slate-700 ring-slate-200",
  };
}

function getMenuLabel(itemId: string) {
  const labels: Record<string, string> = {
    "personal-info": "Thông tin cá nhân",
    notifications: "Thông báo",
    courses: "Khóa học của tôi",
    progress: "Sự tiến bộ của tôi",
    achievements: "Thành tích",
    billing: "Lịch sử thanh toán",
    activation: "Nhập mã kích hoạt",
    logout: "Đăng xuất",
  };

  return labels[itemId] ?? itemId;
}

function getMenuIdByHash(hash: string) {
  if (hash === "#my-courses") {
    return "courses";
  }

  if (hash === "#achievements") {
    return "achievements";
  }

  if (hash === "#payment-history") {
    return "billing";
  }

  return "personal-info";
}

function LoadingCards() {
  return (
    <div className="grid gap-4">
      {[0, 1].map((item) => (
        <div
          key={item}
          className="animate-pulse rounded-[24px] border border-[#e7edf3] bg-white p-6 shadow-[0_20px_50px_rgba(20,42,74,0.06)]"
        >
          <div className="h-6 w-40 rounded-full bg-slate-200" />
          <div className="mt-4 h-8 w-3/5 rounded-full bg-slate-200" />
          <div className="mt-6 h-4 w-full rounded-full bg-slate-100" />
          <div className="mt-3 h-4 w-4/5 rounded-full bg-slate-100" />
        </div>
      ))}
    </div>
  );
}

type EditableProfileForm = {
  fullName: string;
  phone: string;
  birthday: string;
  gender: string;
  location: string;
  bio: string;
  avatarUrl: string;
  profileCharacterId: string;
};

function buildProfileForm(auth: AuthResponse | null, profile: ProfileResponse | null): EditableProfileForm {
  return {
    fullName: profile?.fullName ?? auth?.fullName ?? "",
    phone: profile?.phone ?? "",
    birthday: profile?.birthday ?? "",
    gender: profile?.gender ?? "",
    location: profile?.location ?? "",
    bio: profile?.bio ?? "",
    avatarUrl: profile?.avatarUrl ?? "",
    profileCharacterId: profile?.profileCharacterId ?? "1",
  };
}

function buildProfileUpdatePayload(form: EditableProfileForm): UpdateProfileRequest {
  return {
    fullName: form.fullName.trim(),
    phone: form.phone.trim() || null,
    avatarUrl: form.avatarUrl.trim() || undefined,
    bio: form.bio.trim() || undefined,
    birthday: form.birthday || null,
    gender: form.gender.trim() || undefined,
    location: form.location.trim() || undefined,
    profileCharacterId: form.profileCharacterId,
  };
}

function ProfileEditModal({
  open,
  values,
  saving,
  characters,
  onClose,
  onChange,
  onSubmit,
}: {
  open: boolean;
  values: EditableProfileForm;
  saving: boolean;
  characters: ProfileCharacterDto[];
  onClose: () => void;
  onChange: (field: keyof EditableProfileForm, value: string) => void;
  onSubmit: () => void;
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/45 px-4 py-6 backdrop-blur-sm">
      <div className="w-full max-w-[720px] overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_rgba(15,23,42,0.28)]">
        <div className="flex items-start justify-between gap-4 border-b border-[#edf0f4] px-6 py-5 sm:px-8">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#5ea332]">Profile</p>
            <h2 className="mt-2 text-[28px] font-semibold tracking-tight text-[#203a63]">Cập nhật thông tin cá nhân</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f7fafc] text-[#607089] transition hover:bg-[#eef4f8]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="grid gap-4 px-6 py-6 sm:grid-cols-2 sm:px-8">
          <label className="block">
            <span className="text-[14px] font-medium text-[#5f6f85]">Họ và tên</span>
            <input
              value={values.fullName}
              onChange={(event) => onChange("fullName", event.target.value)}
              className="mt-2 h-12 w-full rounded-[14px] border border-[#d7dfe8] px-4 text-[15px] text-[#203a63] outline-none transition focus:border-[#5bcf58] focus:ring-4 focus:ring-[#5bcf58]/15"
            />
          </label>

          <label className="block">
            <span className="text-[14px] font-medium text-[#5f6f85]">Số điện thoại</span>
            <input
              value={values.phone}
              onChange={(event) => onChange("phone", event.target.value)}
              className="mt-2 h-12 w-full rounded-[14px] border border-[#d7dfe8] px-4 text-[15px] text-[#203a63] outline-none transition focus:border-[#5bcf58] focus:ring-4 focus:ring-[#5bcf58]/15"
            />
          </label>

          <label className="block">
            <span className="text-[14px] font-medium text-[#5f6f85]">Ngày sinh</span>
            <input
              type="date"
              value={values.birthday}
              onChange={(event) => onChange("birthday", event.target.value)}
              className="mt-2 h-12 w-full rounded-[14px] border border-[#d7dfe8] px-4 text-[15px] text-[#203a63] outline-none transition focus:border-[#5bcf58] focus:ring-4 focus:ring-[#5bcf58]/15"
            />
          </label>

          <label className="block">
            <span className="text-[14px] font-medium text-[#5f6f85]">Giới tính</span>
            <input
              value={values.gender}
              onChange={(event) => onChange("gender", event.target.value)}
              placeholder="Nam / Nữ / Khác"
              className="mt-2 h-12 w-full rounded-[14px] border border-[#d7dfe8] px-4 text-[15px] text-[#203a63] outline-none transition focus:border-[#5bcf58] focus:ring-4 focus:ring-[#5bcf58]/15"
            />
          </label>

          <label className="block sm:col-span-2">
            <span className="text-[14px] font-medium text-[#5f6f85]">Địa chỉ</span>
            <input
              value={values.location}
              onChange={(event) => onChange("location", event.target.value)}
              className="mt-2 h-12 w-full rounded-[14px] border border-[#d7dfe8] px-4 text-[15px] text-[#203a63] outline-none transition focus:border-[#5bcf58] focus:ring-4 focus:ring-[#5bcf58]/15"
            />
          </label>

          <label className="block sm:col-span-2">
            <span className="text-[14px] font-medium text-[#5f6f85]">Nhân vật đồng hành AI</span>
            <select
              value={values.profileCharacterId}
              onChange={(event) => onChange("profileCharacterId", event.target.value)}
              className="mt-2 h-12 w-full rounded-[14px] border border-[#d7dfe8] px-4 text-[15px] text-[#203a63] bg-white outline-none transition focus:border-[#5bcf58] focus:ring-4 focus:ring-[#5bcf58]/15"
            >
              {characters.map((char) => (
                <option key={char.id} value={char.id}>
                  {char.name} ({char.prompt.slice(0, 30)}...)
                </option>
              ))}
            </select>
          </label>

          <label className="block sm:col-span-2">
            <span className="text-[14px] font-medium text-[#5f6f85]">Giới thiệu bản thân</span>
            <textarea
              value={values.bio}
              onChange={(event) => onChange("bio", event.target.value)}
              rows={4}
              className="mt-2 w-full rounded-[14px] border border-[#d7dfe8] px-4 py-3 text-[15px] text-[#203a63] outline-none transition focus:border-[#5bcf58] focus:ring-4 focus:ring-[#5bcf58]/15"
            />
          </label>
        </div>

        <div className="flex flex-wrap justify-end gap-3 border-t border-[#edf0f4] px-6 py-5 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-full border border-[#d6deea] px-5 py-3 text-[14px] font-semibold text-[#244167] transition hover:bg-[#f7fbff]"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={onSubmit}
            disabled={saving}
            className="inline-flex items-center justify-center rounded-full bg-[#5bcf58] px-5 py-3 text-[14px] font-bold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {saving ? "Đang lưu..." : "Lưu thay đổi"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProfileDashboardView() {
  const { auth, profile, setAuth, setProfile, logout, isLoading: isAuthLoading } = useAuth();
  const [activeMenuId, setActiveMenuId] = useState("personal-info");
  const [profileForm, setProfileForm] = useState<EditableProfileForm>(() => buildProfileForm(null, null));
  const [isProfileLoading, setIsProfileLoading] = useState(true);
  const [isProfileSaving, setIsProfileSaving] = useState(false);
  const [isAvatarUploading, setIsAvatarUploading] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [userCourses, setUserCourses] = useState<UserCourseResponse[]>([]);
  const [courseProgressMap, setCourseProgressMap] = useState<Record<string, UserCourseLessonProgressSummaryResponse>>({});
  const [isCoursesLoading, setIsCoursesLoading] = useState(true);
  const [coursesError, setCoursesError] = useState("");
  const [paymentOrders, setPaymentOrders] = useState<CourseOrderStatusResponse[]>([]);
  const [isOrdersLoading, setIsOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isNotificationsLoading, setIsNotificationsLoading] = useState(false);
  const [characters, setCharacters] = useState<ProfileCharacterDto[]>([]);
  const [progressData, setProgressData] = useState<UserProgressDetailResponse | null>(null);
  const [isProgressLoading, setIsProgressLoading] = useState(false);
  const [progressError, setProgressError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function loadCharacters() {
      try {
        const list = await getCharacters();
        if (!cancelled) {
          setCharacters(list);
        }
      } catch {
        // Quiet fallback
      }
    }
    void loadCharacters();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (activeMenuId !== "progress" || !auth?.userId) {
      return;
    }

    let cancelled = false;
    async function loadProgress() {
      try {
        setIsProgressLoading(true);
        setProgressError("");
        const res = await getUserProgress(auth!.userId);
        if (!cancelled) {
          setProgressData(res);
        }
      } catch (err) {
        if (!cancelled) {
          setProgressError(err instanceof Error ? err.message : "Không thể tải tiến trình học tập.");
        }
      } finally {
        if (!cancelled) {
          setIsProgressLoading(false);
        }
      }
    }

    void loadProgress();
    return () => {
      cancelled = true;
    };
  }, [activeMenuId, auth?.userId]);

  useEffect(() => {
    if (!auth?.userId) return;

    let cancelled = false;
    async function loadNotifications() {
      try {
        setIsNotificationsLoading(true);
        const items = await getUserNotifications(Number(auth!.userId));
        if (!cancelled) {
          setNotifications(items);
        }
      } catch {
        // Quiet fallback
      } finally {
        if (!cancelled) {
          setIsNotificationsLoading(false);
        }
      }
    }

    void loadNotifications();

    return () => {
      cancelled = true;
    };
  }, [auth?.userId]);

  const handleMarkAsRead = async (notificationId: number) => {
    if (!auth?.userId) return;
    try {
      await markNotificationAsRead(Number(auth.userId), notificationId);
      setNotifications((prev) =>
        prev.map((n) => (n.id === notificationId ? { ...n, isRead: true } : n))
      );
    } catch {
      // Ignore
    }
  };

  const handleMarkAllAsRead = async () => {
    if (!auth?.userId) return;
    try {
      await markAllNotificationsAsRead(Number(auth.userId));
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      showToast("success", "Đã đánh dấu đọc tất cả thông báo.");
    } catch {
      // Ignore
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const syncMenuByHash = () => {
      setActiveMenuId(getMenuIdByHash(window.location.hash));
    };

    syncMenuByHash();
    window.addEventListener("hashchange", syncMenuByHash);

    return () => {
      window.removeEventListener("hashchange", syncMenuByHash);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadProfileDetail() {
      if (isAuthLoading) {
        setIsProfileLoading(true);
        return;
      }

      if (!auth?.userId) {
        setProfile(null);
        setProfileForm(buildProfileForm(auth, null));
        setIsProfileLoading(false);
        return;
      }

      try {
        setIsProfileLoading(true);
        const nextProfile = await getProfile(auth.userId);
        if (!cancelled) {
          setProfile(nextProfile);
          setProfileForm(buildProfileForm(auth, nextProfile));
        }
      } catch (error) {
        if (!cancelled) {
          showToast("error", error instanceof Error ? error.message : "Khong the tai ho so nguoi dung.");
        }
      } finally {
        if (!cancelled) {
          setIsProfileLoading(false);
        }
      }
    }

    void loadProfileDetail();

    return () => {
      cancelled = true;
    };
  }, [auth, auth?.userId, isAuthLoading, setProfile]);

  useEffect(() => {
    let cancelled = false;

    async function loadUserOwnedCourses() {
      if (isAuthLoading) {
        setIsCoursesLoading(true);
        return;
      }

      if (!auth?.userId) {
        setUserCourses([]);
        setCourseProgressMap({});
        setCoursesError("");
        setIsCoursesLoading(false);
        return;
      }

      try {
        setIsCoursesLoading(true);
        setCoursesError("");
        const courses = await getUserCourses(auth.userId);
        const progressResults = await Promise.allSettled(
          courses.map((course) => getUserCourseLessonProgressSummary(auth.userId, course.courseId)),
        );

        if (!cancelled) {
          setUserCourses(courses);
          const nextProgressMap: Record<string, UserCourseLessonProgressSummaryResponse> = {};
          progressResults.forEach((result, index) => {
            if (result.status === "fulfilled") {
              nextProgressMap[courses[index].courseId] = result.value;
            }
          });
          setCourseProgressMap(nextProgressMap);
        }
      } catch (error) {
        if (!cancelled) {
          setUserCourses([]);
          setCourseProgressMap({});
          setCoursesError(error instanceof Error ? error.message : "Không thể tải khóa học của bạn.");
        }
      } finally {
        if (!cancelled) {
          setIsCoursesLoading(false);
        }
      }
    }

    void loadUserOwnedCourses();

    return () => {
      cancelled = true;
    };
  }, [auth?.userId, isAuthLoading]);

  useEffect(() => {
    let cancelled = false;

    async function loadPaymentOrders() {
      if (activeMenuId !== "billing") {
        return;
      }

      if (isAuthLoading) {
        setIsOrdersLoading(true);
        return;
      }

      if (!auth?.userId) {
        setPaymentOrders([]);
        setOrdersError("");
        setIsOrdersLoading(false);
        return;
      }

      try {
        setIsOrdersLoading(true);
        setOrdersError("");
        const orders = await getUserCourseOrders(auth.userId);

        if (!cancelled) {
          setPaymentOrders(orders);
        }
      } catch (error) {
        if (!cancelled) {
          setPaymentOrders([]);
          setOrdersError(error instanceof Error ? error.message : "Không thể tải lịch sử thanh toán.");
        }
      } finally {
        if (!cancelled) {
          setIsOrdersLoading(false);
        }
      }
    }

    void loadPaymentOrders();

    return () => {
      cancelled = true;
    };
  }, [activeMenuId, auth?.userId, isAuthLoading]);

  const profileData = {
    fullName: auth?.fullName ?? profile?.fullName ?? profilePreviewFallback.fullName,
    email: auth?.email ?? profilePreviewFallback.email,
    birthday: profile?.birthday ?? profilePreviewFallback.birthday,
    phone: profile?.phone ?? profilePreviewFallback.phone,
    gender: profile?.gender ?? null,
    bio: profile?.bio ?? null,
    address: profile?.location ?? profilePreviewFallback.address,
    profileCharacterId: profile?.profileCharacterId ?? "1",
    avatarUrl: profile?.avatarUrl ?? "",
  };

  const completedCertificates = useMemo(() => {
    return userCourses
      .map((userCourse) => {
        const progressSummary = courseProgressMap[userCourse.courseId] ?? null;
        const completedLessons = progressSummary?.completedLessons ?? 0;
        const totalLessons = progressSummary?.totalLessons ?? 0;
        const aggregateProgress = progressSummary && totalLessons > 0
          ? normalizeProgressPercent((completedLessons * 100) / totalLessons)
          : normalizeProgressPercent(Number(userCourse.progressPercent ?? 0));
        const isCompleted = userCourse.status.trim().toLowerCase() === "completed" || aggregateProgress >= 100;

        if (!isCompleted) {
          return null;
        }

        const issuedAt = userCourse.completedAt
          ?? (progressSummary?.lessonProgresses.length
            ? [...progressSummary.lessonProgresses]
                .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt))[0]
                ?.updatedAt ?? null
            : null)
          ?? userCourse.startedAt
          ?? null;

        return {
          id: userCourse.id,
          code: buildCertificateCode(userCourse.course.levelCode, userCourse.courseId),
          title: userCourse.course.levelCode
            ? `Chứng chỉ hoàn thành ${userCourse.course.levelCode}`
            : "Chứng chỉ hoàn thành khóa học",
          subtitle: userCourse.course.title,
          levelCode: userCourse.course.levelCode ?? null,
          issuedAt,
          progressPercent: aggregateProgress,
          completedLessons,
          totalLessons,
          courseSlug: userCourse.course.slug,
        };
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
      .sort((left, right) => (right.issuedAt ?? "").localeCompare(left.issuedAt ?? ""));
  }, [courseProgressMap, userCourses]);

  const handleUnavailableClick = (label: string) => {
    showToast("warning", `${label} đang là giao diện mẫu, mình chưa nối form chỉnh sửa.`);
  };

  const personalInfoRows = [
    { key: "fullName", label: "Họ và tên", value: profileData.fullName, action: "edit" as const },
    { key: "email", label: "Email", value: profileData.email, action: "lock" as const },
    { key: "birthday", label: "Ngày sinh", value: formatValue(profileData.birthday), action: "edit" as const },
    { key: "phone", label: "Số điện thoại", value: formatValue(profileData.phone), action: "edit" as const },
    { key: "gender", label: "Giới tính", value: formatValue(profileData.gender), action: "edit" as const },
    { key: "address", label: "Địa chỉ", value: formatValue(profileData.address), action: "edit" as const },
    { key: "bio", label: "Giới thiệu", value: formatValue(profileData.bio), action: "edit" as const },
    {
      key: "profileCharacterId",
      label: "Nhân vật đồng hành AI",
      value: characters.find((c) => c.id === profileData.profileCharacterId)?.name ?? "Hài Hước (Mặc định)",
      action: "edit" as const
    },
  ];

  const syncProfileState = (nextProfile: ProfileResponse) => {
    setProfile(nextProfile);
    setProfileForm(buildProfileForm(auth, nextProfile));
    if (auth) {
      setAuth({
        ...auth,
        fullName: nextProfile.fullName ?? auth.fullName ?? null,
      });
    }
  };

  const openEditModal = () => {
    if (!profile && !auth?.userId) {
      showToast("warning", "Bạn cần đăng nhập để cập nhật hồ sơ.");
      return;
    }

    setProfileForm(buildProfileForm(auth, profile));
    setIsEditModalOpen(true);
  };

  const handleProfileFormChange = (field: keyof EditableProfileForm, value: string) => {
    setProfileForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSaveProfile = async () => {
    if (!auth?.userId) {
      showToast("warning", "Không xác định được tài khoản để cập nhật.");
      return;
    }

    if (!profileForm.fullName.trim()) {
      showToast("warning", "Họ và tên không được để trống.");
      return;
    }

    try {
      setIsProfileSaving(true);
      const updatedProfile = await updateProfile(auth.userId, buildProfileUpdatePayload(profileForm));
      syncProfileState(updatedProfile);
      setIsEditModalOpen(false);
      showToast("success", "Đã cập nhật thông tin cá nhân.");
    } catch (error) {
      showToast("error", error instanceof Error ? error.message : "Không thể cập nhật hồ sơ.");
    } finally {
      setIsProfileSaving(false);
    }
  };

  const handleAvatarFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) {
      return;
    }

    if (!auth?.userId) {
      showToast("warning", "Bạn cần đăng nhập để đổi ảnh đại diện.");
      return;
    }

    try {
      setIsAvatarUploading(true);
      const avatarUrl = await uploadProfileAvatar(file);
      const updatedProfile = await updateProfile(auth.userId, buildProfileUpdatePayload({
        ...buildProfileForm(auth, profile),
        avatarUrl,
      }));
      syncProfileState(updatedProfile);
      showToast("success", "Đã cập nhật ảnh đại diện.");
    } catch (error) {
      showToast("error", error instanceof Error ? error.message : "Không thể cập nhật ảnh đại diện.");
    } finally {
      setIsAvatarUploading(false);
    }
  };

  const handleMenuClick = (itemId: string, label: string) => {
    if (itemId === "personal-info") {
      setActiveMenuId(itemId);
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", window.location.pathname);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (itemId === "courses") {
      setActiveMenuId(itemId);
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `${window.location.pathname}#my-courses`);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (itemId === "achievements") {
      setActiveMenuId(itemId);
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `${window.location.pathname}#achievements`);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (itemId === "billing") {
      setActiveMenuId(itemId);
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `${window.location.pathname}#payment-history`);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (itemId === "progress") {
      setActiveMenuId(itemId);
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `${window.location.pathname}#learning-progress`);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (itemId === "logout") {
      logout();
      showToast("success", "Đã đăng xuất");
      return;
    }

    showToast("warning", `${label} đang là mục giao diện mẫu.`);
  };

  const isCoursesView = activeMenuId === "courses";
  const isAchievementsView = activeMenuId === "achievements";
  const isBillingView = activeMenuId === "billing";
  const isNotificationsView = activeMenuId === "notifications";
  const isProgressView = activeMenuId === "progress";

  return (
    <main className="min-h-[calc(100svh-76px)] bg-white">
      <div className="mx-auto max-w-[1280px] lg:grid lg:grid-cols-[320px_minmax(0,1fr)] lg:divide-x lg:divide-[#e6e9ef]">
        <aside className="px-6 py-10 sm:px-10 lg:px-8 lg:py-16 xl:px-12">
          <div className="mx-auto max-w-[226px]">
            <div className="flex flex-col items-center">
              <div className="flex h-[224px] w-[224px] items-center justify-center overflow-hidden rounded-[8px] bg-[#ececec]">
                {profileData.avatarUrl ? (
                  <div
                    role="img"
                    aria-label={profileData.fullName}
                    className="h-full w-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${profileData.avatarUrl})` }}
                  />
                ) : (
                  <AvatarPlaceholderIcon />
                )}
              </div>

              <input
                id="profile-avatar-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarFileChange}
              />
              <label
                htmlFor="profile-avatar-upload"
                className={`mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-[#d1d5db] bg-white px-4 py-3 text-[15px] font-medium text-[#243b61] transition hover:bg-[#f8fafc] ${
                  isAvatarUploading ? "pointer-events-none opacity-70" : ""
                }`}
              >
                <CameraIcon />
                <span>{isAvatarUploading ? "Đang tải ảnh..." : "Thay ảnh đại diện"}</span>
              </label>
            </div>

            <nav className="mt-12 space-y-1.5">
              {profileMenuItems.map((item) => {
                const active = item.id === activeMenuId;
                const label = getMenuLabel(item.id);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleMenuClick(item.id, label)}
                    className={`flex w-full items-center gap-3 rounded-[8px] px-2 py-2 text-left transition ${
                      active ? "text-[#38ad42]" : "text-[#8f98a8] hover:bg-[#f8fafc] hover:text-[#556277]"
                    }`}
                  >
                    <ProfileMenuIcon id={item.id} active={active} />
                    <span className={`text-[17px] ${active ? "font-semibold" : "font-medium"}`}>{label}</span>
                    {item.badge ? (
                      <span className="ml-auto inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#9ca3af] px-1 text-[10px] font-bold text-white">
                        {item.badge}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <section className="px-6 py-10 sm:px-10 lg:px-10 lg:py-12 xl:px-10">
          <div className="mx-auto max-w-[960px]">
            {isCoursesView ? (
              <section id="my-courses">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#5ea332]">
                      My Course
                    </p>
                    <h1 className="mt-2 text-[30px] font-semibold tracking-tight text-[#203a63] sm:text-[36px]">
                      Khóa học của tôi
                    </h1>
                    <p className="mt-2 max-w-[620px] text-[15px] leading-7 text-[#607089]">
                      Danh sách khóa học đã được cấp quyền cho tài khoản này. Bạn có thể vào học tiếp ngay từ đây.
                    </p>
                  </div>

                  <div className="inline-flex min-w-[118px] items-center justify-center rounded-full bg-[#edf9e8] px-4 py-2 text-[14px] font-semibold text-[#2d7a25]">
                    {userCourses.length} khóa học
                  </div>
                </div>

                <div className="mt-8">
                  {isCoursesLoading ? (
                    <LoadingCards />
                  ) : coursesError ? (
                    <div className="rounded-[24px] border border-rose-200 bg-rose-50 px-6 py-5 text-[15px] text-rose-700">
                      {coursesError}
                    </div>
                  ) : userCourses.length === 0 ? (
                    <div className="rounded-[28px] border border-dashed border-[#d5dee8] bg-[#f8fbff] px-6 py-10 text-center shadow-[0_20px_50px_rgba(20,42,74,0.04)]">
                      <h3 className="text-[24px] font-semibold text-[#203a63]">Bạn chưa có khóa học nào</h3>
                      <p className="mt-3 text-[15px] leading-7 text-[#607089]">
                        Khi mua khóa học thành công, danh sách sẽ tự động hiển thị tại đây.
                      </p>
                      <Link
                        href="/khoa-hoc"
                        className="mt-6 inline-flex items-center justify-center rounded-full bg-[#ff7a1a] px-6 py-3 text-[15px] font-bold text-white transition hover:brightness-105"
                      >
                        Khám phá khóa học
                      </Link>
                    </div>
                  ) : (
                    <div className="grid gap-5">
                      {userCourses.map((userCourse) => {
                        const statusMeta = getCourseStatusMeta(userCourse.status);
                        const progressSummary = courseProgressMap[userCourse.courseId] ?? null;
                        const fallbackCourseProgress = normalizeProgressPercent(Number(userCourse.progressPercent ?? 0));
                        const totalLessons = progressSummary?.totalLessons ?? 0;
                        const completedLessons = progressSummary?.completedLessons ?? 0;
                        const aggregateProgressPercent = progressSummary && totalLessons > 0
                          ? normalizeProgressPercent(
                              progressSummary.lessonProgresses.reduce(
                                (total, lessonProgress) => total + Number(lessonProgress.progressPercent ?? 0),
                                0,
                              ) / totalLessons,
                            )
                          : fallbackCourseProgress;
                        const displayProgressPercent = progressSummary
                          ? normalizeProgressPercent(Math.max(fallbackCourseProgress, aggregateProgressPercent))
                          : fallbackCourseProgress;
                        const currentLessonProgress = progressSummary?.currentLessonId
                          ? progressSummary.lessonProgresses.find((item) => item.lessonId === progressSummary.currentLessonId) ?? null
                          : progressSummary?.lessonProgresses[0] ?? null;
                        const currentLessonProgressPercent = normalizeProgressPercent(
                          Number(currentLessonProgress?.progressPercent ?? 0),
                        );
                        const startedAtDisplay = userCourse.startedAt
                          ?? (progressSummary?.lessonProgresses.length
                            ? [...progressSummary.lessonProgresses]
                                .sort((left, right) => left.updatedAt.localeCompare(right.updatedAt))[0]
                                ?.updatedAt ?? null
                            : null);

                        return (
                          <article
                            key={userCourse.id}
                            className="rounded-[28px] border border-[#e7edf3] bg-white p-6 shadow-[0_20px_50px_rgba(20,42,74,0.06)]"
                          >
                            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-3">
                                  <span className={`inline-flex rounded-full px-3 py-1 text-[13px] font-semibold ring-1 ${statusMeta.className}`}>
                                    {statusMeta.label}
                                  </span>
                                  {userCourse.course.levelCode ? (
                                    <span className="inline-flex rounded-full bg-[#f5f7fb] px-3 py-1 text-[13px] font-medium text-[#53627a]">
                                      Trình độ {userCourse.course.levelCode}
                                    </span>
                                  ) : null}
                                </div>

                                <h3 className="mt-4 text-[24px] font-semibold text-[#203a63]">
                                  {userCourse.course.title}
                                </h3>

                                <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#607089]">
                                  {userCourse.course.shortDescription?.trim() || "Khóa học đã được cấp quyền cho tài khoản của bạn."}
                                </p>
                              </div>

                              <div className="grid min-w-[220px] grid-cols-2 gap-3 rounded-[22px] bg-[#f7fbff] p-4">
                                <div>
                                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a97aa]">
                                    Học phí
                                  </p>
                                  <p className="mt-2 text-[18px] font-semibold text-[#203a63]">
                                    {formatCurrency(userCourse.course.price, userCourse.course.currency)}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a97aa]">
                                    Tiến độ
                                  </p>
                                  <p className="mt-2 text-[18px] font-semibold text-[#203a63]">
                                    {displayProgressPercent}%
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a97aa]">
                                    Bắt đầu
                                  </p>
                                  <p className="mt-2 text-[15px] font-medium text-[#4f5d73]">
                                    {formatDate(startedAtDisplay)}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a97aa]">
                                    Hết hạn
                                  </p>
                                  <p className="mt-2 text-[15px] font-medium text-[#4f5d73]">
                                    {formatDate(userCourse.expiredAt)}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="mt-6">
                              <div className="flex items-center justify-between text-[13px] font-medium text-[#607089]">
                                <span>Tiến trình học tập</span>
                                <span>{displayProgressPercent}% tiến độ thực học</span>
                              </div>
                              <div className="mt-3 h-3 overflow-hidden rounded-full bg-[#e9eef5]">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-[#6cd34f] to-[#1e9f76]"
                                  style={{ width: `${displayProgressPercent}%` }}
                                />
                              </div>
                              {progressSummary ? (
                                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-[#607089]">
                                  <span>
                                    Hoàn thành lesson:{" "}
                                    <span className="font-semibold text-[#203a63]">
                                      {completedLessons}/{totalLessons}
                                    </span>
                                  </span>
                                  {currentLessonProgressPercent > 0 ? (
                                    <span>
                                      Bài hiện tại:{" "}
                                      <span className="font-semibold text-[#203a63]">{currentLessonProgressPercent}%</span>
                                    </span>
                                  ) : null}
                                </div>
                              ) : null}
                            </div>

                            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                              <p className="text-[14px] text-[#607089]">
                                Mã khóa học: <span className="font-semibold text-[#203a63]">{userCourse.course.code}</span>
                              </p>

                              <Link
                                href={`/khoa-hoc/${userCourse.course.slug}`}
                                className="inline-flex items-center justify-center rounded-full bg-[#5bcf58] px-6 py-3 text-[15px] font-bold text-white transition hover:brightness-105"
                              >
                                Vào khóa học
                              </Link>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              </section>
            ) : isAchievementsView ? (
              <section id="achievements">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#5ea332]">
                      Achievement
                    </p>
                    <h1 className="mt-2 text-[30px] font-semibold tracking-tight text-[#203a63] sm:text-[36px]">
                      Chứng chỉ của tôi
                    </h1>
                    <p className="mt-2 max-w-[620px] text-[15px] leading-7 text-[#607089]">
                      Khi bạn hoàn thành trọn vẹn một khóa học như N5, hệ thống sẽ mở khóa chứng chỉ hoàn thành tương ứng và hiển thị tại đây.
                    </p>
                  </div>

                  <div className="inline-flex min-w-[118px] items-center justify-center rounded-full bg-[#eef5ff] px-4 py-2 text-[14px] font-semibold text-[#335c99]">
                    {completedCertificates.length} chứng chỉ
                  </div>
                </div>

                <div className="mt-8">
                  {isCoursesLoading ? (
                    <LoadingCards />
                  ) : coursesError ? (
                    <div className="rounded-[24px] border border-rose-200 bg-rose-50 px-6 py-5 text-[15px] text-rose-700">
                      {coursesError}
                    </div>
                  ) : completedCertificates.length === 0 ? (
                    <div className="rounded-[28px] border border-dashed border-[#d5dee8] bg-[#f8fbff] px-6 py-10 text-center shadow-[0_20px_50px_rgba(20,42,74,0.04)]">
                      <h3 className="text-[24px] font-semibold text-[#203a63]">Bạn chưa có chứng chỉ nào</h3>
                      <p className="mt-3 text-[15px] leading-7 text-[#607089]">
                        Hãy hoàn thành 100% một khóa học để mở khóa card chứng chỉ tương ứng, ví dụ hoàn thành khóa N5 sẽ nhận chứng chỉ N5.
                      </p>
                      <Link
                        href="/khoa-hoc"
                        className="mt-6 inline-flex items-center justify-center rounded-full bg-[#ff7a1a] px-6 py-3 text-[15px] font-bold text-white transition hover:brightness-105"
                      >
                        Đi tới khóa học
                      </Link>
                    </div>
                  ) : (
                    <div className="grid gap-5 xl:grid-cols-2">
                      {completedCertificates.map((certificate) => {
                        const tone = getCertificateTone(certificate.levelCode);

                        return (
                          <article
                            key={certificate.id}
                            className={`overflow-hidden rounded-[30px] border bg-gradient-to-br ${tone.panel} ${tone.border} shadow-[0_24px_60px_rgba(20,42,74,0.10)]`}
                          >
                            <div className={`h-3 w-full bg-gradient-to-r ${tone.ribbon}`} />

                            <div className="relative px-6 py-6 sm:px-7 sm:py-7">
                              <div className="absolute right-6 top-6 text-[72px] font-black tracking-[-0.08em] text-[#203a63]/7">
                                {certificate.levelCode ?? "JLPT"}
                              </div>

                              <div className="relative">
                                <div className="flex flex-wrap items-center gap-3">
                                  <span className={`inline-flex rounded-full px-3 py-1 text-[12px] font-bold uppercase tracking-[0.16em] ${tone.badge}`}>
                                    Đã cấp
                                  </span>
                                  <span className="inline-flex rounded-full bg-white/80 px-3 py-1 text-[12px] font-semibold text-[#5c6b80] ring-1 ring-white/70">
                                    {certificate.code}
                                  </span>
                                </div>

                                <h3 className="mt-5 text-[28px] font-semibold tracking-tight text-[#203a63]">
                                  {certificate.title}
                                </h3>
                                <p className="mt-2 text-[16px] font-medium text-[#4e5d74]">
                                  {certificate.subtitle}
                                </p>

                                <div className="mt-6 grid grid-cols-2 gap-3 rounded-[22px] bg-white/75 p-4 backdrop-blur-sm">
                                  <div>
                                    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a97aa]">
                                      Người nhận
                                    </p>
                                    <p className="mt-2 text-[16px] font-semibold text-[#203a63]">
                                      {profileData.fullName}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a97aa]">
                                      Ngày cấp
                                    </p>
                                    <p className="mt-2 text-[16px] font-semibold text-[#203a63]">
                                      {formatDate(certificate.issuedAt)}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a97aa]">
                                      Tiến độ
                                    </p>
                                    <p className="mt-2 text-[16px] font-semibold text-[#203a63]">
                                      {certificate.progressPercent}%
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a97aa]">
                                      Lesson hoàn thành
                                    </p>
                                    <p className="mt-2 text-[16px] font-semibold text-[#203a63]">
                                      {certificate.completedLessons}/{certificate.totalLessons || "?"}
                                    </p>
                                  </div>
                                </div>

                                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                  <p className="text-[14px] leading-6 text-[#607089]">
                                    Chứng chỉ này xác nhận bạn đã hoàn thành khóa học và đạt đầy đủ tiến độ yêu cầu của chương trình.
                                  </p>

                                  <Link
                                    href={`/khoa-hoc/${certificate.courseSlug}`}
                                    className="inline-flex items-center justify-center rounded-full bg-[#203a63] px-5 py-3 text-[14px] font-bold text-white transition hover:brightness-110"
                                  >
                                    Xem khóa học
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              </section>
            ) : isNotificationsView ? (
              <section id="notifications">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#5ea332]">
                      Notifications
                    </p>
                    <h1 className="mt-2 text-[30px] font-semibold tracking-tight text-[#203a63] sm:text-[36px]">
                      Thông báo của tôi
                    </h1>
                    <p className="mt-2 max-w-[620px] text-[15px] leading-7 text-[#607089]">
                      Cập nhật thông báo hệ thống, trạng thái đơn hàng thanh toán VNPAY và nhắc nhở tiến độ học tập.
                    </p>
                  </div>

                  {notifications.some((n) => !n.isRead) ? (
                    <button
                      type="button"
                      onClick={handleMarkAllAsRead}
                      className="inline-flex items-center justify-center rounded-full border border-[#d6deea] px-4 py-2 text-[13px] font-semibold text-[#244167] transition hover:bg-[#f7fbff]"
                    >
                      Đánh dấu đã đọc tất cả
                    </button>
                  ) : null}
                </div>

                <div className="mt-8">
                  {isNotificationsLoading ? (
                    <LoadingCards />
                  ) : notifications.length === 0 ? (
                    <div className="rounded-[28px] border border-dashed border-[#d5dee8] bg-[#f8fbff] px-6 py-10 text-center shadow-[0_20px_50px_rgba(20,42,74,0.04)]">
                      <h3 className="text-[24px] font-semibold text-[#203a63]">Bạn chưa có thông báo nào</h3>
                      <p className="mt-3 text-[15px] leading-7 text-[#607089]">
                        Khi có cập nhật mới về thanh toán hay bài thi thử, thông báo sẽ tự động xuất hiện ở đây.
                      </p>
                    </div>
                  ) : (
                    <div className="grid gap-4">
                      {notifications.map((item) => (
                        <article
                          key={item.id}
                          className={`rounded-[24px] border p-5 transition shadow-[0_10px_30px_rgba(20,42,74,0.04)] ${
                            item.isRead
                              ? "border-[#e7edf3] bg-white opacity-80"
                              : "border-[#b6e4b4] bg-[#f6fff5]"
                          }`}
                        >
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <div className="flex items-center gap-3">
                                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                                  item.type === "payment"
                                    ? "bg-amber-100 text-amber-800"
                                    : item.type === "course"
                                    ? "bg-blue-100 text-blue-800"
                                    : "bg-emerald-100 text-emerald-800"
                                }`}>
                                  {item.type}
                                </span>
                                {!item.isRead ? (
                                  <span className="inline-flex h-2 w-2 rounded-full bg-[#5bcf58]" />
                                ) : null}
                              </div>
                              <h3 className="mt-2 text-[18px] font-semibold text-[#203a63]">
                                {item.title}
                              </h3>
                              <p className="mt-2 text-[14.5px] leading-6 text-[#4f5d73]">
                                {item.content}
                              </p>
                              <p className="mt-3 text-[12.5px] text-[#8fa0b5]">
                                {formatDateTime(item.createdAt)}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              {!item.isRead ? (
                                <button
                                  type="button"
                                  onClick={() => handleMarkAsRead(item.id)}
                                  className="text-[13px] font-medium text-[#5ea332] hover:underline"
                                >
                                  Đã đọc
                                </button>
                              ) : null}
                              {item.targetUrl ? (
                                <Link
                                  href={item.targetUrl}
                                  className="inline-flex items-center justify-center rounded-full bg-[#203a63] px-4 py-1.5 text-[13px] font-semibold text-white transition hover:bg-[#142643]"
                                >
                                  Xem ngay
                                </Link>
                              ) : null}
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            ) : isBillingView ? (
              <section id="payment-history">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#5ea332]">
                      Billing
                    </p>
                    <h1 className="mt-2 text-[30px] font-semibold tracking-tight text-[#203a63] sm:text-[36px]">
                      Lịch sử thanh toán
                    </h1>
                    <p className="mt-2 max-w-[620px] text-[15px] leading-7 text-[#607089]">
                      Theo dõi các đơn hàng khóa học, trạng thái thanh toán và quyền học đã được cấp cho tài khoản của bạn.
                    </p>
                  </div>

                  <div className="inline-flex min-w-[118px] items-center justify-center rounded-full bg-[#eef5ff] px-4 py-2 text-[14px] font-semibold text-[#335c99]">
                    {paymentOrders.length} đơn hàng
                  </div>
                </div>

                <div className="mt-8">
                  {isOrdersLoading ? (
                    <LoadingCards />
                  ) : ordersError ? (
                    <div className="rounded-[24px] border border-rose-200 bg-rose-50 px-6 py-5 text-[15px] text-rose-700">
                      {ordersError}
                    </div>
                  ) : paymentOrders.length === 0 ? (
                    <div className="rounded-[28px] border border-dashed border-[#d5dee8] bg-[#f8fbff] px-6 py-10 text-center shadow-[0_20px_50px_rgba(20,42,74,0.04)]">
                      <h3 className="text-[24px] font-semibold text-[#203a63]">Bạn chưa có giao dịch nào</h3>
                      <p className="mt-3 text-[15px] leading-7 text-[#607089]">
                        Lịch sử đơn hàng sẽ xuất hiện tại đây sau khi bạn tạo thanh toán khóa học.
                      </p>
                      <Link
                        href="/khoa-hoc"
                        className="mt-6 inline-flex items-center justify-center rounded-full bg-[#ff7a1a] px-6 py-3 text-[15px] font-bold text-white transition hover:brightness-105"
                      >
                        Đi tới trang khóa học
                      </Link>
                    </div>
                  ) : (
                    <div className="grid gap-5">
                      {paymentOrders.map((order) => {
                        const statusMeta = getOrderStatusMeta(order.status);

                        return (
                          <article
                            key={order.orderId}
                            className="rounded-[28px] border border-[#e7edf3] bg-white p-6 shadow-[0_20px_50px_rgba(20,42,74,0.06)]"
                          >
                            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-3">
                                  <span className={`inline-flex rounded-full px-3 py-1 text-[13px] font-semibold ring-1 ${statusMeta.className}`}>
                                    {statusMeta.label}
                                  </span>
                                  <span className="inline-flex rounded-full bg-[#f5f7fb] px-3 py-1 text-[13px] font-medium text-[#53627a]">
                                    Mã đơn {order.orderCode}
                                  </span>
                                </div>

                                <h3 className="mt-4 text-[24px] font-semibold text-[#203a63]">
                                  {order.courseTitle}
                                </h3>

                                <p className="mt-3 text-[15px] leading-7 text-[#607089]">
                                  Đơn hàng được tạo lúc {formatDateTime(order.createdAt)}.
                                  {order.paidAt ? ` Thanh toán hoàn tất lúc ${formatDateTime(order.paidAt)}.` : " Hệ thống sẽ cập nhật ngay khi giao dịch được xác nhận."}
                                </p>
                              </div>

                              <div className="grid min-w-[240px] grid-cols-2 gap-3 rounded-[22px] bg-[#f7fbff] p-4">
                                <div>
                                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a97aa]">
                                    Số tiền
                                  </p>
                                  <p className="mt-2 text-[18px] font-semibold text-[#203a63]">
                                    {formatCurrency(order.amount, order.currency)}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a97aa]">
                                    Trạng thái
                                  </p>
                                  <p className="mt-2 text-[18px] font-semibold text-[#203a63]">
                                    {statusMeta.label}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a97aa]">
                                    Mã khóa học
                                  </p>
                                  <p className="mt-2 text-[15px] font-medium text-[#4f5d73]">
                                    #{order.courseId}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a97aa]">
                                    Mã đơn nội bộ
                                  </p>
                                  <p className="mt-2 text-[15px] font-medium text-[#4f5d73]">
                                    #{order.orderId}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                              <p className="text-[14px] text-[#607089]">
                                Quyền học sẽ tự động mở khi đơn hàng chuyển sang trạng thái <span className="font-semibold text-[#203a63]">Thành công</span>.
                              </p>

                              <div className="flex flex-wrap gap-3">
                                <Link
                                  href={`/thanh-toan/ket-qua?orderId=${order.orderId}&orderCode=${encodeURIComponent(order.orderCode)}`}
                                  className="inline-flex items-center justify-center rounded-full border border-[#d6deea] px-5 py-3 text-[14px] font-semibold text-[#244167] transition hover:bg-[#f7fbff]"
                                >
                                  Xem chi tiết
                                </Link>

                                {order.courseSlug ? (
                                  <Link
                                    href={`/khoa-hoc/${order.courseSlug}`}
                                    className="inline-flex items-center justify-center rounded-full bg-[#5bcf58] px-5 py-3 text-[14px] font-bold text-white transition hover:brightness-105"
                                  >
                                    Xem khóa học
                                  </Link>
                                ) : null}
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              </section>
            ) : isProgressView ? (
              <section id="progress">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#5ea332]">
                      My Learning Progress
                    </p>
                    <h1 className="mt-2 text-[30px] font-semibold tracking-tight text-[#203a63] sm:text-[36px]">
                      Sự tiến bộ của tôi
                    </h1>
                    <p className="mt-2 max-w-[620px] text-[15px] leading-7 text-[#607089]">
                      Xem thống kê chi tiết tiến độ các bài học, từ vựng lưu trữ và xu hướng điểm thi thử JLPT.
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  {isProgressLoading ? (
                    <LoadingCards />
                  ) : progressError ? (
                    <div className="rounded-[24px] border border-rose-200 bg-rose-50 px-6 py-5 text-[15px] text-rose-700">
                      {progressError}
                    </div>
                  ) : !progressData ? (
                    <div className="rounded-[28px] border border-dashed border-[#d5dee8] bg-[#f8fbff] px-6 py-10 text-center shadow-[0_20px_50px_rgba(20,42,74,0.04)]">
                      <h3 className="text-[24px] font-semibold text-[#203a63]">Chưa có dữ liệu tiến độ</h3>
                      <p className="mt-3 text-[15px] leading-7 text-[#607089]">
                        Hãy học các bài học hoặc tham gia thi thử để hệ thống bắt đầu thống kê sự tiến bộ của bạn.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-8">
                      {/* Top Metric Cards */}
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div className="rounded-[24px] border border-[#e7edf3] bg-gradient-to-br from-white to-[#f9fbfd] p-5 shadow-[0_10px_30px_rgba(20,42,74,0.04)]">
                          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#8fa0b5]">Bài học hoàn thành</p>
                          <p className="mt-3 text-[32px] font-black text-[#203a63]">{progressData.completedLessons} <span className="text-[18px] font-medium text-[#8fa0b5]">/ {progressData.totalLessons}</span></p>
                          <p className="mt-2 text-[13px] text-[#607089]">Trên tổng số bài học của các khóa đăng ký</p>
                        </div>

                        <div className="rounded-[24px] border border-[#e7edf3] bg-gradient-to-br from-white to-[#fcfdfb] p-5 shadow-[0_10px_30px_rgba(20,42,74,0.04)]">
                          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#8fa0b5]">Từ vựng đã lưu</p>
                          <p className="mt-3 text-[32px] font-black text-[#5ea332]">{progressData.savedVocabulariesCount} <span className="text-[18px] font-medium text-[#8fa0b5]">từ</span></p>
                          <p className="mt-2 text-[13px] text-[#607089]">Đã lưu vào sổ tay từ vựng yêu thích</p>
                        </div>

                        <div className="rounded-[24px] border border-[#e7edf3] bg-gradient-to-br from-white to-[#fffefb] p-5 shadow-[0_10px_30px_rgba(20,42,74,0.04)]">
                          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#8fa0b5]">Điểm thi thử TB</p>
                          <p className="mt-3 text-[32px] font-black text-[#e57d22]">{progressData.averageExamScore} <span className="text-[18px] font-medium text-[#8fa0b5]">/ 180</span></p>
                          <p className="mt-2 text-[13px] text-[#607089]">Điểm thi trung bình trên các lần nộp bài</p>
                        </div>
                      </div>

                      {/* Main grids: Courses Progress & Exam Trend */}
                      <div className="grid gap-6 md:grid-cols-2">
                        {/* Courses Progress */}
                        <div className="rounded-[28px] border border-[#e7edf3] bg-white p-6 shadow-[0_20px_50px_rgba(20,42,74,0.04)]">
                          <h3 className="text-[18px] font-bold text-[#203a63]">Tiến độ theo khóa học</h3>
                          <div className="mt-6 space-y-5">
                            {progressData.courseProgresses.length === 0 ? (
                              <p className="text-[14px] text-[#8fa0b5] italic">Chưa đăng ký khóa học nào.</p>
                            ) : (
                              progressData.courseProgresses.map((c) => (
                                <div key={c.courseId} className="space-y-2">
                                  <div className="flex items-center justify-between text-[14px] font-semibold text-[#203a63]">
                                    <span>{c.courseTitle}</span>
                                    <span>{c.progressPercent}%</span>
                                  </div>
                                  <div className="h-2.5 overflow-hidden rounded-full bg-[#f1f5f9]">
                                    <div
                                      className="h-full rounded-full bg-gradient-to-r from-[#6cd34f] to-[#1e9f76]"
                                      style={{ width: `${c.progressPercent}%` }}
                                    />
                                  </div>
                                  <div className="flex justify-between text-[12px] text-[#8fa0b5]">
                                    <span>Trình độ: {c.levelCode}</span>
                                    <span>{c.completedLessons} / {c.totalLessons} bài học</span>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>

                        {/* Exam Trend */}
                        <div className="rounded-[28px] border border-[#e7edf3] bg-white p-6 shadow-[0_20px_50px_rgba(20,42,74,0.04)]">
                          <h3 className="text-[18px] font-bold text-[#203a63]">Lịch sử & Xu hướng điểm thi</h3>
                          <div className="mt-6 space-y-4">
                            {progressData.examScoreTrend.length === 0 ? (
                              <p className="text-[14px] text-[#8fa0b5] italic">Chưa tham gia thi thử lần nào.</p>
                            ) : (
                              progressData.examScoreTrend.slice(-4).map((attempt) => (
                                <div key={attempt.attemptId} className="flex items-center justify-between border-b border-[#f1f5f9] pb-3 last:border-b-0 last:pb-0">
                                  <div>
                                    <p className="text-[14px] font-semibold text-[#203a63]">{attempt.examTitle}</p>
                                    <p className="text-[12px] text-[#8fa0b5]">{formatDate(attempt.submittedAt)} • Cấp độ {attempt.level}</p>
                                  </div>
                                  <div className="text-right">
                                    <p className="text-[16px] font-bold text-[#e57d22]">{attempt.score}/180</p>
                                    <p className={`text-[11px] font-semibold uppercase ${attempt.score >= 90 ? "text-emerald-600" : "text-rose-500"}`}>
                                      {attempt.score >= 90 ? "Đạt" : "Chưa đạt"}
                                    </p>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Recent Activities Log */}
                      <div className="rounded-[28px] border border-[#e7edf3] bg-white p-6 shadow-[0_20px_50px_rgba(20,42,74,0.04)]">
                        <h3 className="text-[18px] font-bold text-[#203a63]">Hoạt động học tập gần đây</h3>
                        <div className="mt-6 relative border-l-2 border-[#e2e8f0] pl-6 ml-3 space-y-6">
                          {progressData.recentActivities.length === 0 ? (
                            <p className="text-[14px] text-[#8fa0b5] italic -ml-6 pl-6">Chưa có hoạt động học tập nào được ghi nhận.</p>
                          ) : (
                            progressData.recentActivities.map((act, index) => {
                              const iconColor = act.type === "exam"
                                ? "bg-amber-500"
                                : act.type === "vocabulary"
                                ? "bg-emerald-500"
                                : "bg-blue-500";

                              return (
                                <div key={index} className="relative">
                                  {/* Dot */}
                                  <span className={`absolute -left-[31px] top-1.5 flex h-4 w-4 rounded-full border-2 border-white ring-2 ring-[#e2e8f0] ${iconColor}`} />
                                  
                                  <div>
                                    <p className="text-[14.5px] font-medium text-[#334155]">{act.description}</p>
                                    <p className="mt-1 text-[12px] text-[#8fa0b5]">{formatDateTime(act.createdAt)}</p>
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            ) : (
              <section id="personal-info">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h1 className="text-[34px] font-medium tracking-tight text-[#203a63] sm:text-[42px]">
                      Thông tin cá nhân
                    </h1>
                    <p className="mt-3 max-w-[620px] text-[15px] leading-7 text-[#607089]">
                      Cập nhật hồ sơ cơ bản và ảnh đại diện đồng bộ với tài khoản hiện tại của bạn.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={openEditModal}
                    className="inline-flex items-center justify-center rounded-full bg-[#5bcf58] px-5 py-3 text-[14px] font-bold text-white transition hover:brightness-105"
                  >
                    Chỉnh sửa hồ sơ
                  </button>
                </div>

                <div className="mt-8 border-t border-[#edf0f4]">
                  {isProfileLoading ? (
                    <div className="border-b border-[#edf0f4] py-6 text-[15px] text-[#607089]">
                      Đang tải thông tin hồ sơ...
                    </div>
                  ) : (
                    personalInfoRows.map((row) => (
                      <div
                        key={row.key}
                        className="grid grid-cols-1 gap-4 border-b border-[#edf0f4] py-5 sm:grid-cols-[190px_minmax(0,1fr)_120px] sm:items-center sm:gap-6"
                      >
                        <p className="text-[18px] text-[#7f8ca0]">{row.label}</p>

                        <div className="min-w-0 text-[18px] text-[#4f5d73]">
                          {row.key === "email" ? (
                            <div className="flex items-center gap-2 text-[#a85469]">
                              <GoogleBadge />
                              <span className="truncate">{row.value}</span>
                            </div>
                          ) : (
                            <span className={row.key === "fullName" ? "text-[#213a62]" : ""}>{row.value}</span>
                          )}
                        </div>

                        <div className="flex justify-start sm:justify-end">
                          {row.action === "lock" ? (
                            <LockIcon />
                          ) : (
                            <button
                              type="button"
                              onClick={openEditModal}
                              className="text-[16px] font-medium text-[#5ea332] transition hover:text-[#43811c]"
                            >
                              chỉnh sửa
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </section>
            )}
          </div>
        </section>
      </div>
      <ProfileEditModal
        open={isEditModalOpen}
        values={profileForm}
        saving={isProfileSaving}
        characters={characters}
        onClose={() => setIsEditModalOpen(false)}
        onChange={handleProfileFormChange}
        onSubmit={handleSaveProfile}
      />
    </main>
  );
}




