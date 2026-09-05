import { Suspense } from "react";
import { CourseCatalogView } from "@/features/courses/components/CourseCatalogView";
import { PublicSiteLayout } from "@/shared/components/layout/PublicSiteLayout";

function CoursesPageContent() {
  return (
    <PublicSiteLayout>
      <CourseCatalogView />
    </PublicSiteLayout>
  );
}

export default function CoursesPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-white" />}>
      <CoursesPageContent />
    </Suspense>
  );
}
