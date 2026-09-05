import { request } from "@/services/api/client";
import type {
  UpdateUserLessonProgressRequest,
  UpdateUserLessonProgressResponse,
  UserCourseLessonProgressSummaryResponse,
} from "@/shared/types/api";

export function getUserCourseLessonProgressSummary(userId: string, courseId: string) {
  return request<UserCourseLessonProgressSummaryResponse>(`/api/users/${userId}/courses/${courseId}/lesson-progress`);
}

export function updateUserLessonProgress(userId: string, lessonId: string, data: UpdateUserLessonProgressRequest) {
  return request<UpdateUserLessonProgressResponse>(`/api/users/${userId}/lessons/${lessonId}/progress`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}
