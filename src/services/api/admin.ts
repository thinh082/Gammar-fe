import { request } from "@/services/api/client";
import type {
  AdminManagementOverviewResponse,
  AdminUserCourseManagementOverviewResponse,
  AdminReportSectionResponse,
  AdminReportsOverviewResponse,
  AdminStatisticsOverviewResponse,
} from "@/shared/types/api";

const managementOverviewRequestKey = "management-overview";
const reportsOverviewRequestKey = "reports-overview";
const statisticsOverviewRequestKey = "statistics-overview";

const requestCache = new Map<string, Promise<unknown>>();

function rememberRequest<T>(key: string, factory: () => Promise<T>) {
  const existingRequest = requestCache.get(key);
  if (existingRequest) {
    return existingRequest as Promise<T>;
  }

  const pendingRequest = factory().finally(() => {
    if (requestCache.get(key) === pendingRequest) {
      requestCache.delete(key);
    }
  });

  requestCache.set(key, pendingRequest);
  return pendingRequest;
}

export function getAdminManagementOverview() {
  return rememberRequest(managementOverviewRequestKey, () =>
    request<AdminManagementOverviewResponse>("/api/admin/management/overview"),
  );
}

export function getAdminUserCourseManagement(keyword?: string, status?: string, page = 1, pageSize = 20) {
  const searchParams = new URLSearchParams();

  if (keyword?.trim()) {
    searchParams.set("keyword", keyword.trim());
  }

  if (status?.trim()) {
    searchParams.set("status", status.trim());
  }

  searchParams.set("page", String(page));
  searchParams.set("pageSize", String(pageSize));

  const query = searchParams.toString();
  return request<AdminUserCourseManagementOverviewResponse>(`/api/admin/management/user-courses${query ? `?${query}` : ""}`);
}

export function getAdminReportsOverview() {
  return rememberRequest(reportsOverviewRequestKey, () =>
    request<AdminReportsOverviewResponse>("/api/admin/reports/overview"),
  );
}

export function getAdminCoursePublicationReport() {
  return request<AdminReportSectionResponse>("/api/admin/reports/course-publication");
}

export function getAdminVocabularyInventoryReport() {
  return request<AdminReportSectionResponse>("/api/admin/reports/vocabulary-inventory");
}

export function getAdminUserCourseProgressReport() {
  return request<AdminReportSectionResponse>("/api/admin/reports/user-course-progress");
}

export function getAdminStatisticsOverview() {
  return rememberRequest(statisticsOverviewRequestKey, () =>
    request<AdminStatisticsOverviewResponse>("/api/admin/statistics/overview"),
  );
}
