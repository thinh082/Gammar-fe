import Link from "next/link";
import type { ReactNode } from "react";

type AdminMetric = {
  label: string;
  value: string;
  description: string;
  tone?: "emerald" | "amber" | "sky" | "slate";
};

type AdminFilterItem = {
  label: string;
  value: string;
  hint?: string;
};

type AdminInsight = {
  label: string;
  value: string;
  description: string;
};

type AdminAction = {
  label: string;
  tone?: "primary" | "neutral" | "danger";
};

type AdminRow = {
  id: string;
  cells: ReactNode[];
  actions?: AdminAction[];
};

type AdminMockCollectionViewProps = {
  moduleLabel: string;
  title: string;
  description: string;
  primaryActionLabel?: string;
  secondaryActionLabel?: string;
  metrics: AdminMetric[];
  filtersTitle: string;
  filtersDescription: string;
  filters: AdminFilterItem[];
  tableTitle: string;
  tableDescription: string;
  columns: string[];
  rows: AdminRow[];
  insightsTitle?: string;
  insights?: AdminInsight[];
};

export function AdminStatusBadge({
  label,
  tone = "slate",
}: {
  label: string;
  tone?: "emerald" | "amber" | "rose" | "sky" | "slate";
}) {
  const toneClassName = {
    emerald: "border border-emerald-200 bg-emerald-50 text-emerald-700",
    amber: "border border-amber-200 bg-amber-50 text-amber-700",
    rose: "border border-rose-200 bg-rose-50 text-rose-700",
    sky: "border border-sky-200 bg-sky-50 text-sky-700",
    slate: "border border-slate-200 bg-slate-100 text-slate-600",
  }[tone];

  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${toneClassName}`}>{label}</span>;
}

function MetricCard({ metric }: { metric: AdminMetric }) {
  const accentClassName = {
    emerald: "from-[#effdf3] to-white text-[#166534]",
    amber: "from-[#fff8e7] to-white text-[#92400e]",
    sky: "from-[#edf7ff] to-white text-[#0c4a6e]",
    slate: "from-[#f8fafc] to-white text-[#334155]",
  }[metric.tone ?? "slate"];

  return (
    <article className={`rounded-[24px] border border-slate-200 bg-gradient-to-br px-5 py-5 shadow-[0_10px_28px_rgba(15,23,42,0.05)] ${accentClassName}`}>
      <p className="text-sm font-semibold text-slate-500">{metric.label}</p>
      <p className="mt-4 text-[34px] font-black tracking-[-0.04em] text-slate-900">{metric.value}</p>
      <p className="mt-3 text-sm leading-6 text-slate-600">{metric.description}</p>
    </article>
  );
}

function ActionButton({ action }: { action: AdminAction }) {
  const className = {
    primary: "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
    neutral: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
    danger: "border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100",
  }[action.tone ?? "neutral"];

  return (
    <button
      type="button"
      className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${className}`}
    >
      {action.label}
    </button>
  );
}

export function AdminMockCollectionView({
  moduleLabel,
  title,
  description,
  primaryActionLabel = "Thêm mới",
  secondaryActionLabel = "Xuất báo cáo",
  metrics,
  filtersTitle,
  filtersDescription,
  filters,
  tableTitle,
  tableDescription,
  columns,
  rows,
  insightsTitle = "Điểm nhấn vận hành",
  insights = [],
}: AdminMockCollectionViewProps) {
  return (
    <section className="space-y-6">
      <div className="overflow-hidden rounded-[30px] border border-slate-200 bg-[linear-gradient(135deg,#ffffff_0%,#f1fbf4_36%,#eef7ff_100%)] px-6 py-6 shadow-[0_18px_46px_rgba(15,23,42,0.06)] sm:px-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-[760px]">
            <p className="text-[12px] font-black uppercase tracking-[0.2em] text-emerald-700">{moduleLabel}</p>
            <h1 className="mt-3 text-[34px] font-black tracking-[-0.05em] text-slate-950 sm:text-[42px]">{title}</h1>
            <p className="mt-3 text-[15px] leading-7 text-slate-600">{description}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
            >
              {secondaryActionLabel}
            </button>
            <button
              type="button"
              className="rounded-full bg-[#ff7a1a] px-5 py-3 text-sm font-black uppercase tracking-[0.04em] text-white transition hover:brightness-105"
            >
              {primaryActionLabel}
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[260px_minmax(0,1fr)_300px]">
        <aside className="xl:col-span-1">
          <div className="sticky top-24 rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_16px_34px_rgba(15,23,42,0.06)]">
            <p className="text-[12px] font-black uppercase tracking-[0.18em] text-emerald-700">Bộ lọc</p>
            <h2 className="mt-2 text-[24px] font-black tracking-[-0.04em] text-slate-950">{filtersTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">{filtersDescription}</p>

            <div className="mt-5 space-y-3">
              {filters.map((filter) => (
                <div key={`${filter.label}-${filter.value}`} className="rounded-[20px] border border-slate-200 bg-slate-50 px-4 py-3">
                  <p className="text-[12px] font-black uppercase tracking-[0.14em] text-slate-500">{filter.label}</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">{filter.value}</p>
                  {filter.hint ? <p className="mt-1 text-xs leading-5 text-slate-500">{filter.hint}</p> : null}
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-2">
              <button
                type="button"
                className="rounded-full bg-[#2f9e44] px-4 py-3 text-sm font-black uppercase tracking-[0.04em] text-white transition hover:brightness-105"
              >
                Áp dụng
              </button>
              <button
                type="button"
                className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
              >
                Đặt lại
              </button>
            </div>
          </div>
        </aside>

        <div className="xl:col-span-1">
          <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_16px_38px_rgba(15,23,42,0.06)]">
            <div className="border-b border-slate-200 px-5 py-5 sm:px-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[12px] font-black uppercase tracking-[0.18em] text-emerald-700">Danh sách</p>
                  <h2 className="mt-2 text-[26px] font-black tracking-[-0.04em] text-slate-950">{tableTitle}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{tableDescription}</p>
                </div>
                <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-700">
                  {rows.length} bản ghi mẫu
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    {columns.map((column) => (
                      <th
                        key={column}
                        className="px-5 py-4 text-left text-[12px] font-black uppercase tracking-[0.14em] text-slate-500 sm:px-6"
                      >
                        {column}
                      </th>
                    ))}
                    <th className="px-5 py-4 text-right text-[12px] font-black uppercase tracking-[0.14em] text-slate-500 sm:px-6">
                      Hành động
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {rows.map((row) => (
                    <tr key={row.id} className="align-top transition hover:bg-slate-50/70">
                      {row.cells.map((cell, index) => (
                        <td key={`${row.id}-${index}`} className="px-5 py-4 text-sm text-slate-700 sm:px-6">
                          {cell}
                        </td>
                      ))}
                      <td className="px-5 py-4 sm:px-6">
                        <div className="flex flex-wrap justify-end gap-2">
                          {(row.actions ?? []).map((action) => (
                            <ActionButton key={`${row.id}-${action.label}`} action={action} />
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <aside className="xl:col-span-1">
          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_16px_34px_rgba(15,23,42,0.06)]">
            <p className="text-[12px] font-black uppercase tracking-[0.18em] text-emerald-700">Bảng phụ</p>
            <h2 className="mt-2 text-[24px] font-black tracking-[-0.04em] text-slate-950">{insightsTitle}</h2>

            <div className="mt-5 space-y-3">
              {insights.map((insight) => (
                <article key={insight.label} className="rounded-[22px] border border-slate-200 bg-[linear-gradient(180deg,#fbfdff_0%,#f8fbff_100%)] px-4 py-4">
                  <p className="text-[12px] font-black uppercase tracking-[0.14em] text-slate-500">{insight.label}</p>
                  <p className="mt-2 text-[24px] font-black tracking-[-0.04em] text-slate-950">{insight.value}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{insight.description}</p>
                </article>
              ))}
            </div>

            <div className="mt-5 rounded-[24px] bg-[#f5fbf6] p-4 text-sm leading-6 text-slate-600">
              Giao diện này đang là bản dựng UI trước. Khi nối API thật, khối bảng và bộ lọc sẽ dùng lại đúng cấu trúc này để đỡ phải làm lại layout.
            </div>

            <Link
              href="/quan-ly"
              className="mt-5 inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
            >
              Về trang tổng quan
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
