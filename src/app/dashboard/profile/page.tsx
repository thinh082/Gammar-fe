"use client";

import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/lib/auth-context";
import { getProfile, updateProfile, getCharacters } from "@/lib/api";
import type { ProfileCharacterDto } from "@/lib/types";
import { TomSelectInput } from "@/components/ui/TomSelectInput";

const wardOptions = [
  { value: "Phường 1", text: "Phường 1" }, { value: "Phường 2", text: "Phường 2" },
  { value: "Phường 3", text: "Phường 3" }, { value: "Phường 4", text: "Phường 4" },
  { value: "Phường 5", text: "Phường 5" }, { value: "Phường 6", text: "Phường 6" },
  { value: "Phường 7", text: "Phường 7" }, { value: "Phường 8", text: "Phường 8" },
  { value: "Phường 9", text: "Phường 9" }, { value: "Phường 10", text: "Phường 10" },
  { value: "Phường 11", text: "Phường 11" }, { value: "Phường 12", text: "Phường 12" },
  { value: "Phường Tân Định", text: "Phường Tân Định" },
  { value: "Phường Đa Kao", text: "Phường Đa Kao" },
  { value: "Phường Bến Nghé", text: "Phường Bến Nghé" },
  { value: "Phường Bến Thành", text: "Phường Bến Thành" },
];

const cityOptions = [
  { value: "Hồ Chí Minh", text: "Hồ Chí Minh" },
  { value: "Hà Nội", text: "Hà Nội" },
  { value: "Đà Nẵng", text: "Đà Nẵng" },
  { value: "Hải Phòng", text: "Hải Phòng" },
  { value: "Cần Thơ", text: "Cần Thơ" },
  { value: "An Giang", text: "An Giang" },
  { value: "Bà Rịa - Vũng Tàu", text: "Bà Rịa - Vũng Tàu" },
  { value: "Bắc Giang", text: "Bắc Giang" },
  { value: "Bắc Ninh", text: "Bắc Ninh" },
  { value: "Bến Tre", text: "Bến Tre" },
  { value: "Bình Dương", text: "Bình Dương" },
  { value: "Bình Định", text: "Bình Định" },
  { value: "Bình Phước", text: "Bình Phước" },
  { value: "Bình Thuận", text: "Bình Thuận" },
  { value: "Cà Mau", text: "Cà Mau" },
  { value: "Đắk Lắk", text: "Đắk Lắk" },
  { value: "Đắk Nông", text: "Đắk Nông" },
  { value: "Đồng Nai", text: "Đồng Nai" },
  { value: "Đồng Tháp", text: "Đồng Tháp" },
  { value: "Gia Lai", text: "Gia Lai" },
  { value: "Hà Tĩnh", text: "Hà Tĩnh" },
  { value: "Huế", text: "Huế" },
  { value: "Khánh Hòa", text: "Khánh Hòa" },
  { value: "Kiên Giang", text: "Kiên Giang" },
  { value: "Lâm Đồng", text: "Lâm Đồng" },
  { value: "Lào Cai", text: "Lào Cai" },
  { value: "Long An", text: "Long An" },
  { value: "Nghệ An", text: "Nghệ An" },
  { value: "Ninh Thuận", text: "Ninh Thuận" },
  { value: "Quảng Nam", text: "Quảng Nam" },
  { value: "Quảng Ngãi", text: "Quảng Ngãi" },
  { value: "Quảng Ninh", text: "Quảng Ninh" },
  { value: "Tây Ninh", text: "Tây Ninh" },
  { value: "Thái Bình", text: "Thái Bình" },
  { value: "Tiền Giang", text: "Tiền Giang" },
  { value: "Trà Vinh", text: "Trà Vinh" },
  { value: "Vĩnh Long", text: "Vĩnh Long" },
];

export default function ProfilePage() {
  const { auth, profile, setProfile } = useAuth();
  const [fullName, setFullName] = useState(profile?.fullName ?? auth?.fullName ?? "");
  const [bio, setBio] = useState(profile?.bio ?? "");
  const [gender, setGender] = useState(profile?.gender ?? "");
  const [birthday, setBirthday] = useState(profile?.birthday ?? "");
  const [street, setStreet] = useState(profile?.location ?? "");
  const [ward, setWard] = useState("");
  const [city, setCity] = useState("");
  const [characterId, setCharacterId] = useState(profile?.profileCharacterId ?? "");
  const [character, setCharacter] = useState<ProfileCharacterDto | null>(null);
  const [characters, setCharacters] = useState<ProfileCharacterDto[]>([]);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!auth) return;
    let cancelled = false;
    Promise.all([
      getProfile(auth.userId),
      getCharacters(),
    ])
      .then(([profileData, charList]) => {
        if (cancelled) return;
        setFullName(profileData.fullName ?? "");
        setBio(profileData.bio ?? "");
        setGender(profileData.gender ?? "");
        setBirthday(profileData.birthday ?? "");
        const parts = (profileData.location ?? "").split(", ");
        setStreet(parts[0] ?? "");
        const matchedWard = wardOptions.find((o) => o.value === parts[1]);
        setWard(matchedWard ? matchedWard.value : parts[1] ?? "");
        const matchedCity = cityOptions.find((o) => o.value === parts[2]);
        setCity(matchedCity ? matchedCity.value : parts[2] ?? "");
        setCharacterId(profileData.profileCharacterId ?? "");
        setCharacter(profileData.character);
        setCharacters(charList);
        setProfile(profileData);
      })
      .catch(() => setMessage("Không thể tải thông tin hồ sơ"))
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [auth]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarPreview(URL.createObjectURL(file));
  };

  const save = async () => {
    if (!auth) return;
    setSaving(true);
    setMessage("");
    const location = [street, ward, city].filter(Boolean).join(", ");
    try {
      const updated = await updateProfile(auth.userId, {
        fullName,
        avatarUrl: avatarPreview || undefined,
        bio,
        gender: gender || undefined,
        birthday: birthday || undefined,
        location,
        profileCharacterId: characterId,
      });
      setProfile(updated);
      setMessage("Đã lưu hồ sơ.");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Không thể lưu hồ sơ");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-emerald-200 border-t-emerald-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">Hồ sơ</h1>
        <p className="mt-0.5 text-xs text-slate-500">Quản lý thông tin cá nhân của bạn.</p>
      </div>

      <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col items-center gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:pb-6">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="group relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-white shadow-md ring-2 ring-emerald-100 transition-all duration-200 hover:ring-4 hover:ring-emerald-200"
          >
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-500 to-lime-500">
              {avatarPreview ? (
                <img src={avatarPreview} alt="" className="h-full w-full object-cover" />
              ) : (
                <span className="text-xl font-black text-white">
                  {(fullName || auth?.email || "?").charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[1px] transition-opacity duration-200 group-hover:opacity-100">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white" aria-hidden="true">
                <path d="M12 15c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v7c0 1.66 1.34 3 3 3z" />
                <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
              </svg>
            </div>
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileSelect} />
          <div className="text-center sm:text-left">
            <h2 className="text-base font-bold text-slate-950">{fullName || "Chưa đặt tên"}</h2>
            <p className="text-xs text-slate-500">{auth?.email}</p>
            {character && (
              <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-100/60">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {character.name}
              </span>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-4 sm:mt-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">Họ và tên</label>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nguyễn Văn A"
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">Giới thiệu</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Giới thiệu bản thân..."
                rows={3}
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Giới tính</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="">Chọn giới tính</option>
                <option value="male">Nam</option>
                <option value="female">Nữ</option>
                <option value="other">Khác</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Ngày sinh</label>
              <input
                type="date"
                value={birthday}
                onChange={(e) => setBirthday(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">Nhân vật hướng dẫn</label>
              <select
                value={characterId}
                onChange={(e) => {
                  setCharacterId(e.target.value);
                  const selected = characters.find((c) => c.id === e.target.value);
                  if (selected) setCharacter(selected);
                }}
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="">Chọn nhân vật</option>
                {characters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Địa chỉ</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">Tên đường</label>
                <input
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="123 Nguyễn Huệ"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Phường/Xã</label>
                <TomSelectInput options={wardOptions} value={ward} onChange={setWard} placeholder="Chọn phường/xã..." />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Tỉnh/Thành phố</label>
                <TomSelectInput options={cityOptions} value={city} onChange={setCity} placeholder="Chọn tỉnh/thành..." />
              </div>
            </div>
          </div>

          {message && (
            <div className={`rounded-lg border px-3.5 py-2.5 text-xs ${
              message === "Đã lưu hồ sơ."
                ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                : "border-red-100 bg-red-50 text-red-600"
            }`}>
              {message}
            </div>
          )}

          <div className="flex justify-end border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 hover:shadow-md active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving && (
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              )}
              {saving ? "Đang lưu..." : "Lưu hồ sơ"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
