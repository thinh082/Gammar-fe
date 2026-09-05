"use client";

import { createContext, useContext, useState, useCallback, useEffect, startTransition, type ReactNode } from "react";
import type { AuthResponse, ProfileResponse } from "./types";

type AuthContextType = {
  auth: AuthResponse | null;
  profile: ProfileResponse | null;
  setAuth: (auth: AuthResponse | null) => void;
  setProfile: (profile: ProfileResponse | null) => void;
  logout: () => void;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuthState] = useState<AuthResponse | null>(null);
  const [profile, setProfileState] = useState<ProfileResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("gammar-auth");

    startTransition(() => {
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed.id != null && parsed.userId == null) {
            parsed.userId = parsed.id;
          }
          setAuthState(parsed);
        } catch {
          // ignore invalid local storage payload
        }
      }
      setIsLoading(false);
    });
  }, []);

  const setAuth = useCallback((a: AuthResponse | null) => {
    const raw = a as Record<string, unknown> | null;
    if (raw && raw.id != null && raw.userId == null) {
      raw.userId = raw.id;
    }

    setAuthState(a);
    if (a) {
      localStorage.setItem("gammar-auth", JSON.stringify(a));
    } else {
      localStorage.removeItem("gammar-auth");
    }
  }, []);

  const setProfile = useCallback((p: ProfileResponse | null) => {
    setProfileState(p);
  }, []);

  const logout = useCallback(() => {
    setAuthState(null);
    setProfileState(null);
    localStorage.removeItem("gammar-auth");
  }, []);

  return (
    <AuthContext.Provider value={{ auth, profile, setAuth, setProfile, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
