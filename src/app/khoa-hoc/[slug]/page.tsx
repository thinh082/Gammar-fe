import { Suspense } from "react";
import { CourseDetailView } from "@/features/courses/components/CourseDetailView";
import { PublicSiteLayout } from "@/shared/components/layout/PublicSiteLayout";

type CourseDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

async function CourseDetailPageContent({ params }: CourseDetailPageProps) {
  const { slug } = await params;

  return (
    <PublicSiteLayout>
      <CourseDetailView slug={slug} />
    </PublicSiteLayout>
  );
}

export default function CourseDetailPage(props: CourseDetailPageProps) {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#f6f8fc]" />}>
      <CourseDetailPageContent {...props} />
    </Suspense>
  );
}
