"use client";

import { useState, useEffect, useCallback } from "react";
import { TOAST_EVENT } from "@/shared/lib/toast-events";
import type { ToastType } from "@/shared/lib/toast-events";

type Toast = { id: number; type: ToastType; message: string };

const styles: Record<ToastType, string> = {
  success: "border-emerald-600 bg-emerald-600 text-white",
  error: "border-red-100 bg-red-50 text-red-900",
  warning: "border-amber-100 bg-amber-50 text-amber-900",
};

export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const handler = (e: Event) => {
      const { type, message } = (e as CustomEvent).detail;
      const id = Date.now();
      setToasts((prev) => [...prev, { id, type, message }]);
      setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000);
    };

    window.addEventListener(TOAST_EVENT, handler);
    return () => window.removeEventListener(TOAST_EVENT, handler);
  }, []);

  const remove = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <div className="fixed right-5 top-5 z-[60] flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`animate-slide-up flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold shadow-lg ${styles[t.type]}`}
        >
          <span className="text-base leading-none">
            {t.type === "success" ? "✓" : t.type === "error" ? "✕" : "!"}
          </span>
          {t.message}
          <button
            type="button"
            onClick={() => remove(t.id)}
            className="ml-2 opacity-60 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
