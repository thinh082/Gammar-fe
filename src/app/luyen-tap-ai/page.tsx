import { Suspense } from "react";
import { AiSpeakingPracticeView } from "@/features/ai-speaking/components/AiSpeakingPracticeView";
import { PublicSiteLayout } from "@/shared/components/layout/PublicSiteLayout";

function AiSpeakingPracticePageContent() {
  return (
    <PublicSiteLayout>
      <AiSpeakingPracticeView />
    </PublicSiteLayout>
  );
}

export default function AiSpeakingPracticePage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#f4fbf6]" />}>
      <AiSpeakingPracticePageContent />
    </Suspense>
  );
}
