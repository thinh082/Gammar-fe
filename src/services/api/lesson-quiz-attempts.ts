import { request } from "@/services/api/client";
import type { QuizSubmissionResultResponse, SubmitLessonQuizRequest } from "@/shared/types/api";

export function submitLessonQuiz(lessonId: string, data: SubmitLessonQuizRequest) {
  return request<QuizSubmissionResultResponse>(`/api/lessons/${lessonId}/quiz/submit`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
