import { request } from "@/services/api/client";
import type {
  AssignUserCourseRequest,
  UpdateUserCourseProgressRequest,
  UserCourseResponse,
} from "@/shared/types/api";

const userCoursesRequests = new Map<string, Promise<UserCourseResponse[]>>();
const userCourseDetailRequests = new Map<string, Promise<UserCourseResponse>>();

function userCourseKey(userId: string, courseId: string) {
  return `${userId}:${courseId}`;
}

export function getUserCourses(userId: string) {
  const existingRequest = userCoursesRequests.get(userId);
  if (existingRequest) {
    return existingRequest;
  }

  const coursesRequest = request<UserCourseResponse[]>(`/api/users/${userId}/courses`).finally(() => {
    if (userCoursesRequests.get(userId) === coursesRequest) {
      userCoursesRequests.delete(userId);
    }
  });

  userCoursesRequests.set(userId, coursesRequest);
  return coursesRequest;
}

export function getUserCourseDetail(userId: string, courseId: string) {
  const key = userCourseKey(userId, courseId);
  const existingRequest = userCourseDetailRequests.get(key);
  if (existingRequest) {
    return existingRequest;
  }

  const detailRequest = request<UserCourseResponse>(`/api/users/${userId}/courses/${courseId}`).finally(() => {
    if (userCourseDetailRequests.get(key) === detailRequest) {
      userCourseDetailRequests.delete(key);
    }
  });

  userCourseDetailRequests.set(key, detailRequest);
  return detailRequest;
}

export async function assignUserCourse(userId: string, data: AssignUserCourseRequest) {
  const assigned = await request<UserCourseResponse>(`/api/users/${userId}/courses`, {
    method: "POST",
    body: JSON.stringify(data),
  });

  userCoursesRequests.delete(userId);
  userCourseDetailRequests.delete(userCourseKey(userId, data.courseId));
  return assigned;
}

export async function updateUserCourseProgress(userId: string, courseId: string, data: UpdateUserCourseProgressRequest) {
  const updated = await request<UserCourseResponse>(`/api/users/${userId}/courses/${courseId}/progress`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });

  userCoursesRequests.delete(userId);
  userCourseDetailRequests.delete(userCourseKey(userId, courseId));
  return updated;
}
