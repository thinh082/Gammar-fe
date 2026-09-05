import { request } from "@/services/api/client";
import type { LoginRequest, RegisterRequest, AuthResponse } from "@/shared/types/api";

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

export function forgotPassword(email: string) {
  return request<{ message: string }>("/api/users/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}
