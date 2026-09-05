import { request } from "@/services/api/client";
import type { LessonDetailResponse } from "@/shared/types/api";

const lessonDetailRequests = new Map<string, Promise<LessonDetailResponse>>();

export function getLessonDetail(lessonId: string) {
  const existingRequest = lessonDetailRequests.get(lessonId);
  if (existingRequest) {
    return existingRequest;
  }

  const lessonRequest = request<LessonDetailResponse>(`/api/lessons/${lessonId}`).finally(() => {
    if (lessonDetailRequests.get(lessonId) === lessonRequest) {
      lessonDetailRequests.delete(lessonId);
    }
  });

  lessonDetailRequests.set(lessonId, lessonRequest);
  return lessonRequest;
}
