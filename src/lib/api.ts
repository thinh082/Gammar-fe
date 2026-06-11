export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  email: string;
  password: string;
  fullName?: string;
};

export type UpdateProfileRequest = {
  fullName?: string;
  avatarUrl?: string;
  bio?: string;
  birthday?: string | null;
  gender?: string;
  location?: string;
  profileCharacterId?: string;
};

export type AuthResponse = {
  userId: string;
  email: string;
  fullName?: string | null;
  profileId?: string | null;
  token?: string | null;
};

export type ProfileResponse = {
  id: string;
  userId: string;
  profileCharacterId: string;
  fullName?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  birthday?: string | null;
  gender?: string | null;
  location?: string | null;
};

export type ProfileCharacterDto = {
  id: string;
  name: string;
  prompt: string;
  description?: string | null;
};

export type ProfileDetailResponse = ProfileResponse & {
  character: ProfileCharacterDto;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://localhost:7170";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Request failed");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export function login(data: LoginRequest) {
  return request<AuthResponse>("/api/users/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function register(data: RegisterRequest) {
  return request<AuthResponse>("/api/users/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function getProfile(userId: string) {
  return request<ProfileDetailResponse>(`/api/users/${userId}/profile`);
}

export function getCharacters() {
  return request<ProfileCharacterDto[]>("/api/profilecharacters");
}

export function updateProfile(userId: string, data: UpdateProfileRequest) {
  return request<ProfileResponse>(`/api/users/${userId}/profile`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}
