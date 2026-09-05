import { request } from "./client";

export interface AssessmentOption {
  id: number;
  optionText: string;
}

export interface AssessmentQuestion {
  id: number;
  questionText: string;
  level: string;
  orderIndex: number;
  options: AssessmentOption[];
}

export interface UserAssessmentAnswer {
  questionId: number;
  selectedOptionId: number;
}

export interface AssessmentResult {
  recommendedLevel: string;
  totalScore: number;
  maxScore: number;
  takenAt: string;
}

export async function getAssessmentQuestions(): Promise<AssessmentQuestion[]> {
  return request<AssessmentQuestion[]>(`/api/assessment/questions`);
}

export async function submitAssessment(
  userId: number,
  answers: UserAssessmentAnswer[]
): Promise<AssessmentResult> {
  return request<AssessmentResult>(`/api/assessment/submit?userId=${userId}`, {
    method: "POST",
    body: JSON.stringify({ answers }),
  });
}

export async function getLatestAssessmentResult(userId: number): Promise<AssessmentResult | null> {
  try {
    return await request<AssessmentResult>(`/api/assessment/users/${userId}/latest`);
  } catch {
    return null;
  }
}
