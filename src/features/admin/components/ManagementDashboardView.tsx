"use client";

import { useEffect, useState } from "react";
import { getAdminManagementOverview } from "@/services/api/admin";
import type { AdminManagementOverviewResponse } from "@/shared/types/api";

export function ManagementDashboardView() {
  const [overview, setOverview] = useState<AdminManagementOverviewResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getAdminManagementOverview()
      .then((response) => {
        if (!active) {
          return;
        }

        setOverview(response);
        setErrorMessage("");
      })
      .catch((error) => {
        if (!active) {
          return;
        }

        setErrorMessage(error instanceof Error ? error.message : "Khong the tai tong quan quan ly.");
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <section className="space-y-6">
        <div className="h-10 w-64 animate-pulse rounded-lg bg-slate-200" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-36 animate-pulse rounded-xl bg-white shadow-sm" />
          ))}
        </div>
        <div className="h-80 animate-pulse rounded-xl bg-white shadow-sm" />
      </section>
    );
  }

  if (errorMessage) {
    return (
      <section className="rounded-xl border border-red-200 bg-red-50 px-6 py-5 text-red-700">
        {errorMessage}
      </section>
    );
  }

  if (!overview) {
    return null;
  }

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Quản lý
          </p>
          <h1 className="mt-2 text-[32px] font-black uppercase tracking-tight text-slate-800">
            Tổng quan quản lý
          </h1>
        </div>
        <p className="text-sm text-slate-500">
          Cap nhat: {new Date(overview.generatedAtUtc).toLocaleString("vi-VN")}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {overview.cards.map((card) => (
          <article
            key={card.key}
            className="rounded-xl border border-slate-200 bg-white px-6 py-5 shadow-[0_10px_24px_rgba(15,23,42,0.05)]"
          >
            <p className="text-sm font-semibold text-slate-500">{card.label}</p>
            <p className="mt-4 text-4xl font-black tracking-tight text-slate-900">
              {card.value}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-600">{card.description}</p>
          </article>
        ))}
      </div>

      <section
        id="modules"
        className="rounded-xl border border-slate-200 bg-white px-7 py-6 shadow-[0_10px_24px_rgba(15,23,42,0.05)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[24px] font-black uppercase tracking-tight text-slate-800">
              Mô đun quản lý
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Danh sách module và endpoint backend hiện có để bạn nối tiếp giao diện admin.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          {overview.modules.map((module) => (
            <article
              key={module.code}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-5"
            >
              <div>
                <h3 className="text-lg font-black text-slate-900">{module.label}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{module.description}</p>
              </div>

              <div id="endpoints" className="mt-5 grid gap-3">
                {module.endpoints.map((endpoint) => (
                  <div
                    key={`${module.code}-${endpoint.method}-${endpoint.endpoint}`}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-4"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black uppercase text-emerald-800">
                        {endpoint.method}
                      </span>
                      <p className="font-semibold text-slate-900">{endpoint.label}</p>
                    </div>
                    <p className="mt-3 font-mono text-sm text-slate-700">{endpoint.endpoint}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-500">{endpoint.description}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
