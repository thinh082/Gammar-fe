import { request } from "@/services/api/client";
import type {
  AssignUserFavoriteVocabularyRequest,
  UserFavoriteVocabularyResponse,
  VocabularyFilters,
  VocabularyResponse,
} from "@/shared/types/api";

function buildVocabularyQuery(filters?: VocabularyFilters) {
  const params = new URLSearchParams();

  if (!filters) {
    return "";
  }

  if (filters.keyword) {
    params.set("keyword", filters.keyword);
  }

  if (filters.levelCode) {
    params.set("levelCode", filters.levelCode);
  }

  if (filters.categoryCode) {
    params.set("categoryCode", filters.categoryCode);
  }

  if (filters.userId) {
    params.set("userId", filters.userId);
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

function buildFavoriteVocabularyQuery(filters?: Omit<VocabularyFilters, "categoryCode" | "userId">) {
  const params = new URLSearchParams();

  if (!filters) {
    return "";
  }

  if (filters.keyword) {
    params.set("keyword", filters.keyword);
  }

  if (filters.levelCode) {
    params.set("levelCode", filters.levelCode);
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

export function getVocabularies(filters?: VocabularyFilters) {
  return request<VocabularyResponse[]>(`/api/vocabularies${buildVocabularyQuery(filters)}`);
}

export function getVocabularyDetail(vocabularyId: string, userId?: string) {
  const query = userId ? `?userId=${encodeURIComponent(userId)}` : "";
  return request<VocabularyResponse>(`/api/vocabularies/${vocabularyId}${query}`);
}

export function getFavoriteVocabularies(userId: string, filters?: Omit<VocabularyFilters, "categoryCode" | "userId">) {
  return request<UserFavoriteVocabularyResponse[]>(
    `/api/users/${userId}/favorite-vocabularies${buildFavoriteVocabularyQuery(filters)}`,
  );
}

export function addFavoriteVocabulary(userId: string, data: AssignUserFavoriteVocabularyRequest) {
  return request<UserFavoriteVocabularyResponse>(`/api/users/${userId}/favorite-vocabularies`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function removeFavoriteVocabulary(userId: string, vocabularyId: string) {
  return request<void>(`/api/users/${userId}/favorite-vocabularies/${vocabularyId}`, {
    method: "DELETE",
  });
}
