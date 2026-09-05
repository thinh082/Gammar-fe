import { request } from "@/services/api/client";
import type { ProfileCharacterDto } from "@/shared/types/api";

export function getCharacters() {
  return request<ProfileCharacterDto[]>("/api/profilecharacters");
}
