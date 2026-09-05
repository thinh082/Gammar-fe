import { request } from "@/services/api/client";
import type {
  CreateLessonDiscussionRequest,
  LessonDiscussionItemResponse,
  LessonDiscussionLikeResponse,
  ToggleLessonDiscussionLikeRequest,
} from "@/shared/types/api";

export function getLessonDiscussions(lessonId: string, userId?: string) {
  const query = userId ? `?userId=${encodeURIComponent(userId)}` : "";
  return request<LessonDiscussionItemResponse[]>(`/api/lessons/${lessonId}/discussions${query}`);
}

export function createLessonDiscussion(lessonId: string, data: CreateLessonDiscussionRequest) {
  return request<LessonDiscussionItemResponse>(`/api/lessons/${lessonId}/discussions`, {
    method: "POST",
    body: JSON.stringify({
      userId: Number(data.userId),
      content: data.content,
    }),
  });
}

export function createLessonDiscussionReply(
  lessonId: string,
  discussionId: string,
  data: CreateLessonDiscussionRequest,
) {
  return request<LessonDiscussionItemResponse>(`/api/lessons/${lessonId}/discussions/${discussionId}/replies`, {
    method: "POST",
    body: JSON.stringify({
      userId: Number(data.userId),
      content: data.content,
    }),
  });
}

export function likeLessonDiscussion(
  lessonId: string,
  discussionId: string,
  data: ToggleLessonDiscussionLikeRequest,
) {
  return request<LessonDiscussionLikeResponse>(`/api/lessons/${lessonId}/discussions/${discussionId}/likes`, {
    method: "POST",
    body: JSON.stringify({
      userId: Number(data.userId),
    }),
  });
}

export function unlikeLessonDiscussion(lessonId: string, discussionId: string, userId: string) {
  return request<LessonDiscussionLikeResponse>(`/api/lessons/${lessonId}/discussions/${discussionId}/likes/${userId}`, {
    method: "DELETE",
  });
}
