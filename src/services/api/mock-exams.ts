import { request } from "./client";

export interface MockExamOption {
  id: number;
  optionText: string;
  orderIndex: number;
}

export interface MockExamQuestion {
  id: number;
  questionText: string;
  audioUrl?: string;
  imageUrl?: string;
  points: number;
  orderIndex: number;
  options: MockExamOption[];
}

export interface MockExamSection {
  id: number;
  title: string;
  orderIndex: number;
  timeLimitMinutes?: number;
  questions: MockExamQuestion[];
}

export interface MockExamDetail {
  id: number;
  title: string;
  level: string;
  durationMinutes: number;
  passingScore: number;
  totalScore: number;
  description?: string;
  sections: MockExamSection[];
}

export interface MockExamSummary {
  id: number;
  title: string;
  level: string;
  durationMinutes: number;
  passingScore: number;
  totalScore: number;
  description?: string;
}

export interface UserAnswerSubmission {
  questionId: number;
  selectedOptionId: number | null;
}

export interface SubmitExamRequest {
  answers: UserAnswerSubmission[];
}

export interface ExamResult {
  attemptId: number;
  mockExamId: number;
  examTitle: string;
  score: number;
  totalScore: number;
  passingScore: number;
  isPassed: boolean;
  submittedAt: string;
}

export async function getMockExams(level?: string): Promise<MockExamSummary[]> {
  const query = level ? `?level=${encodeURIComponent(level)}` : "";
  return request<MockExamSummary[]>(`/api/mockexams${query}`);
}

export async function getMockExamDetail(id: number): Promise<MockExamDetail> {
  return request<MockExamDetail>(`/api/mockexams/${id}`);
}

export async function submitMockExam(
  id: number,
  userId: number,
  answers: UserAnswerSubmission[]
): Promise<ExamResult> {
  return request<ExamResult>(`/api/mockexams/${id}/submit?userId=${userId}`, {
    method: "POST",
    body: JSON.stringify({ answers }),
  });
}

export async function getUserExamHistory(userId: number): Promise<ExamResult[]> {
  return request<ExamResult[]>(`/api/mockexams/users/${userId}/history`);
}
