import { Suspense } from "react";
import { VocabularyLibraryView } from "@/features/vocabulary/components/VocabularyLibraryView";
import { PublicSiteLayout } from "@/shared/components/layout/PublicSiteLayout";

function VocabularyPageContent() {
  return (
    <PublicSiteLayout>
      <VocabularyLibraryView />
    </PublicSiteLayout>
  );
}

export default function VocabularyPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#f7f8ff]" />}>
      <VocabularyPageContent />
    </Suspense>
  );
}
