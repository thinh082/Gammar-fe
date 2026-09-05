import { Suspense } from "react";
import { LessonStudyView } from "@/features/lessons/components/LessonStudyView";

type LessonPageProps = {
  params: Promise<{
    lessonId: string;
  }>;
};

async function LessonPageContent({ params }: LessonPageProps) {
  const { lessonId } = await params;
  return <LessonStudyView lessonId={lessonId} />;
}

export default function LessonPage(props: LessonPageProps) {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#f3f6fe]" />}>
      <LessonPageContent {...props} />
    </Suspense>
  );
}
