import { Suspense } from "react";
import { StatisticsDashboardView } from "@/features/admin/components/StatisticsDashboardView";

export default function ManagementStatisticsPage() {
  return (
    <Suspense fallback={<main className="min-h-[420px] bg-[#eef2f7]" />}>
      <StatisticsDashboardView />
    </Suspense>
  );
}
