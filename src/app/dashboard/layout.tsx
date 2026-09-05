import { Suspense, type ReactNode } from "react";
import { PublicSiteLayout } from "@/shared/components/layout/PublicSiteLayout";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<main className="min-h-screen bg-white" />}>
      <PublicSiteLayout>{children}</PublicSiteLayout>
    </Suspense>
  );
}
