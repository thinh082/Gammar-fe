import { Suspense } from "react";
import { MockExamRoomView } from "@/features/mock-exam/components/MockExamRoomView";

export default function MockExamRoomPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#f2f2f2]" />}>
      <MockExamRoomView />
    </Suspense>
  );
}
