import { request } from "@/services/api/client";
import type {
  CreateCourseRequest,
  CourseDetailResponse,
  CourseFilters,
  CourseLessonItemResponse,
  CourseListItemResponse,
  UpdateCourseRequest,
} from "@/shared/types/api";

const courseDetailRequests = new Map<string, Promise<CourseDetailResponse>>();
const courseLessonsRequests = new Map<string, Promise<CourseLessonItemResponse[]>>();

function buildCoursesQuery(filters?: CourseFilters) {
  const params = new URLSearchParams();

  if (!filters) {
    return "";
  }

  if (filters.keyword?.trim()) {
    params.set("keyword", filters.keyword.trim());
  }

  if (filters.categoryCode) {
    params.set("categoryCode", filters.categoryCode);
  }

  if (filters.levelCode) {
    params.set("levelCode", filters.levelCode);
  }

  if (typeof filters.isFree === "boolean") {
    params.set("isFree", String(filters.isFree));
  }

  if (typeof filters.isHot === "boolean") {
    params.set("isHot", String(filters.isHot));
  }

  if (typeof filters.isPublished === "boolean") {
    params.set("isPublished", String(filters.isPublished));
  } else if (filters.isPublished === null) {
    params.set("isPublished", "");
  }

  if (typeof filters.page === "number") {
    params.set("page", String(filters.page));
  }

  if (typeof filters.pageSize === "number") {
    params.set("pageSize", String(filters.pageSize));
  }

  const query = params.toString();
  return query ? `?${query}` : "";
}

export function getCourses(filters?: CourseFilters) {
  return request<CourseListItemResponse[]>(`/api/courses${buildCoursesQuery(filters)}`);
}

export function getCourseDetail(courseId: string) {
  const existingRequest = courseDetailRequests.get(courseId);
  if (existingRequest) {
    return existingRequest;
  }

  const courseRequest = request<CourseDetailResponse>(`/api/courses/${courseId}`).finally(() => {
    if (courseDetailRequests.get(courseId) === courseRequest) {
      courseDetailRequests.delete(courseId);
    }
  });

  courseDetailRequests.set(courseId, courseRequest);
  return courseRequest;
}

export function getCourseLessons(courseId: string) {
  const existingRequest = courseLessonsRequests.get(courseId);
  if (existingRequest) {
    return existingRequest;
  }

  const lessonsRequest = request<CourseLessonItemResponse[]>(`/api/courses/${courseId}/lessons`).finally(() => {
    if (courseLessonsRequests.get(courseId) === lessonsRequest) {
      courseLessonsRequests.delete(courseId);
    }
  });

  courseLessonsRequests.set(courseId, lessonsRequest);
  return lessonsRequest;
}

export function createCourse(payload: CreateCourseRequest) {
  return request<CourseDetailResponse>("/api/courses", {
    method: "POST",
    body: JSON.stringify({
      productCategoryId: Number(payload.productCategoryId),
      code: payload.code,
      slug: payload.slug,
      title: payload.title,
      shortDescription: payload.shortDescription ?? null,
      thumbnailUrl: payload.thumbnailUrl ?? null,
      levelCode: payload.levelCode ?? null,
      durationMonths: payload.durationMonths ?? null,
      price: payload.price,
      originalPrice: payload.originalPrice ?? null,
      currency: payload.currency || "VND",
      isFree: payload.isFree,
      isHot: payload.isHot,
      isPublished: payload.isPublished,
      sortOrder: payload.sortOrder,
    }),
  });
}

export function updateCourse(courseId: string, payload: UpdateCourseRequest) {
  return request<CourseDetailResponse>(`/api/courses/${courseId}`, {
    method: "PUT",
    body: JSON.stringify({
      productCategoryId: Number(payload.productCategoryId),
      code: payload.code,
      slug: payload.slug,
      title: payload.title,
      shortDescription: payload.shortDescription ?? null,
      thumbnailUrl: payload.thumbnailUrl ?? null,
      levelCode: payload.levelCode ?? null,
      durationMonths: payload.durationMonths ?? null,
      price: payload.price,
      originalPrice: payload.originalPrice ?? null,
      currency: payload.currency,
      isFree: payload.isFree,
      isHot: payload.isHot,
      isPublished: payload.isPublished,
      sortOrder: payload.sortOrder,
    }),
  });
}

export function deleteCourse(courseId: string) {
  return request<void>(`/api/courses/${courseId}`, {
    method: "DELETE",
  });
}
