import { Suspense } from "react";
import { MockExamView } from "@/features/mock-exam/components/MockExamView";
import { PublicSiteLayout } from "@/shared/components/layout/PublicSiteLayout";

function MockExamPageContent() {
  return (
    <PublicSiteLayout>
      <MockExamView />
    </PublicSiteLayout>
  );
}

export default function MockExamPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-white" />}>
      <MockExamPageContent />
    </Suspense>
  );
}
