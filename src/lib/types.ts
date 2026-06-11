export type AuthResponse = {
  userId: string;
  email: string;
  fullName?: string | null;
  profileId?: string | null;
  token?: string | null;
};

export type ProfileResponse = {
  id: string;
  userId: string;
  profileCharacterId: string;
  fullName?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  birthday?: string | null;
  gender?: string | null;
  location?: string | null;
};

export type Lesson = {
  id: string;
  title: string;
  description: string;
  level: "N5" | "N4" | "N3" | "N2";
  order: number;
  lessons?: SubLesson[];
};

export type SubLesson = {
  id: string;
  title: string;
  type: "vocabulary" | "grammar" | "dialogue" | "practice" | "ai-conversation";
  completed?: boolean;
};

export type ProfileCharacterDto = {
  id: string;
  name: string;
  prompt: string;
  description?: string | null;
};

export type DashboardStats = {
  streakDays: number;
  totalLessons: number;
  completedLessons: number;
  totalPracticeSessions: number;
  totalMinutes: number;
  level: string;
};
