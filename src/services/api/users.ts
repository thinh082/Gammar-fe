import { request } from "@/services/api/client";
import type {
  AdminUpdateUserRequest,
  AdminUserListItemResponse,
  ProfileDetailResponse,
  ProfileResponse,
  UpdateProfileRequest,
  UserManagementFilters,
  UserProgressDetailResponse,
} from "@/shared/types/api";

const profileRequests = new Map<string, Promise<ProfileDetailResponse>>();

function buildAdminUsersQuery(filters?: UserManagementFilters) {
  const params = new URLSearchParams();

  if (!filters) {
    return "";
  }

  if (filters.keyword?.trim()) {
    params.set("keyword", filters.keyword.trim());
  }

  if (filters.status?.trim()) {
    params.set("status", filters.status.trim());
  }

  if (filters.gender?.trim()) {
    params.set("gender", filters.gender.trim());
  }

  if (filters.profileCharacterId?.trim()) {
    params.set("profileCharacterId", filters.profileCharacterId.trim());
  }

  if (typeof filters.hasPhone === "boolean") {
    params.set("hasPhone", String(filters.hasPhone));
  }

  if (typeof filters.page === "number") {
    params.set("page", String(filters.page));
  }

  if (typeof filters.pageSize === "number") {
    params.set("pageSize", String(filters.pageSize));
  }

  const query = params.toString();
  return query ? `?${query}` : "";
}

export function getAdminUsers(filters?: UserManagementFilters) {
  return request<AdminUserListItemResponse[]>(`/api/users/admin${buildAdminUsersQuery(filters)}`);
}

export function getProfile(userId: string) {
  const existingRequest = profileRequests.get(userId);
  if (existingRequest) {
    return existingRequest;
  }

  const profileRequest = request<ProfileDetailResponse>(`/api/users/${userId}/profile`).finally(() => {
    if (profileRequests.get(userId) === profileRequest) {
      profileRequests.delete(userId);
    }
  });

  profileRequests.set(userId, profileRequest);
  return profileRequest;
}

export async function updateProfile(userId: string, data: UpdateProfileRequest) {
  const updatedProfile = await request<ProfileResponse>(`/api/users/${userId}/profile`, {
    method: "PUT",
    body: JSON.stringify({
      fullName: data.fullName ?? null,
      phone: data.phone ?? null,
      avatarUrl: data.avatarUrl ?? null,
      bio: data.bio ?? null,
      birthday: data.birthday ?? null,
      gender: data.gender ?? null,
      location: data.location ?? null,
      profileCharacterId: Number(data.profileCharacterId),
    }),
  });

  profileRequests.delete(userId);
  return updatedProfile;
}

export async function uploadProfileAvatar(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("/api/uploads/profile-avatar", {
    method: "POST",
    body: formData,
  });

  const payload = await response.json().catch(() => null) as { url?: string; error?: string } | null;

  if (!response.ok || !payload?.url) {
    throw new Error(payload?.error || "Khong the tai anh len. Vui long thu lai.");
  }

  return payload.url;
}

export async function updateAdminUser(userId: string, data: AdminUpdateUserRequest) {
  const updatedUser = await request<AdminUserListItemResponse>(`/api/users/${userId}/admin`, {
    method: "PUT",
    body: JSON.stringify({
      phone: data.phone ?? null,
      status: data.status,
      fullName: data.fullName ?? null,
      avatarUrl: data.avatarUrl ?? null,
      bio: data.bio ?? null,
      birthday: data.birthday ?? null,
      gender: data.gender ?? null,
      location: data.location ?? null,
      profileCharacterId: Number(data.profileCharacterId),
    }),
  });

  profileRequests.delete(userId);
  return updatedUser;
}

export function getUserProgress(userId: string) {
  return request<UserProgressDetailResponse>(`/api/users/${userId}/progress`);
}

export function changePassword(userId: string, data: any) {
  return request<{ message: string }>(`/api/users/${userId}/change-password`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}
