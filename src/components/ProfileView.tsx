"use client";

import { useState } from "react";
import { updateProfile } from "@/lib/api";
import type { ProfileResponse } from "@/lib/types";
import { Shell } from "@/shared/components/layout/Shell";
import { showToast } from "@/shared/lib/toast-events";

export function ProfileView({
  userId,
  initialProfile,
  onBack,
}: {
  userId: string;
  initialProfile: ProfileResponse | null;
  onBack: () => void;
}) {
  const [fullName, setFullName] = useState(initialProfile?.fullName ?? "");
  const [avatarUrl, setAvatarUrl] = useState(initialProfile?.avatarUrl ?? "");
  const [bio, setBio] = useState(initialProfile?.bio ?? "");
  const [location, setLocation] = useState(initialProfile?.location ?? "");
  const [loading, setLoading] = useState(false);

  const save = async () => {
    setLoading(true);

    try {
      await updateProfile(userId, {
        fullName,
        avatarUrl,
        bio,
        location,
        phone: initialProfile?.phone ?? null,
        gender: initialProfile?.gender ?? undefined,
        birthday: initialProfile?.birthday ?? null,
        profileCharacterId: initialProfile?.profileCharacterId,
      });
      showToast("success", "Đã lưu hồ sơ");
    } catch (e) {
      showToast("error", e instanceof Error ? e.message : "Không thể lưu hồ sơ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Shell>
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-emerald-100 bg-white/95 p-8 shadow-xl shadow-emerald-950/10">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">Profile</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Sửa hồ sơ</h2>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="rounded-full border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50"
          >
            Quay lại
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Họ và tên"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
          <input
            value={avatarUrl}
            onChange={(e) => setAvatarUrl(e.target.value)}
            placeholder="Avatar URL"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Giới thiệu bản thân"
            className="min-h-32 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Địa chỉ"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
          <button
            type="button"
            onClick={save}
            disabled={loading}
            className="w-full rounded-2xl bg-slate-950 px-5 py-4 font-bold text-white shadow-lg shadow-slate-950/10 transition hover:bg-emerald-700 disabled:opacity-60"
          >
            {loading ? "Đang lưu..." : "Lưu hồ sơ"}
          </button>
        </div>
      </div>
    </Shell>
  );
}
