import { Suspense } from "react";
import { ReportsDashboardView } from "@/features/admin/components/ReportsDashboardView";

export default function ManagementReportsPage() {
  return (
    <Suspense fallback={<main className="min-h-[420px] bg-[#eef2f7]" />}>
      <ReportsDashboardView />
    </Suspense>
  );
}
