export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  email: string;
  password: string;
  fullName?: string;
  sendWelcomeEmail?: boolean;
};

export type UpdateProfileRequest = {
  fullName?: string;
  phone?: string | null;
  avatarUrl?: string;
  bio?: string;
  birthday?: string | null;
  gender?: string;
  location?: string;
  profileCharacterId?: string;
};

export type AdminUpdateUserRequest = {
  phone?: string | null;
  status: string;
  fullName?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  birthday?: string | null;
  gender?: string | null;
  location?: string | null;
  profileCharacterId: string;
};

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
  phone?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  birthday?: string | null;
  gender?: string | null;
  location?: string | null;
};

export type ProfileCharacterDto = {
  id: string;
  name: string;
  prompt: string;
  description?: string | null;
};

export type ProfileDetailResponse = ProfileResponse & {
  character: ProfileCharacterDto;
};

export type AdminUserListItemResponse = {
  id: string;
  email: string;
  phone?: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
  profileId?: string | null;
  fullName?: string | null;
  avatarUrl?: string | null;
  gender?: string | null;
  location?: string | null;
  profileCharacterId?: string | null;
  profileCharacterName?: string | null;
};

export type UserManagementFilters = {
  keyword?: string;
  status?: string;
  gender?: string;
  profileCharacterId?: string;
  hasPhone?: boolean;
  page?: number;
  pageSize?: number;
};

export type ProductCategoryResponse = {
  id: string;
  code: string;
  name: string;
  description?: string | null;
  sortOrder: number;
  isActive: boolean;
};

export type CourseListItemResponse = {
  id: string;
  productCategoryId: string;
  productCategoryCode: string;
  productCategoryName: string;
  code: string;
  slug: string;
  title: string;
  shortDescription?: string | null;
  thumbnailUrl?: string | null;
  levelCode?: string | null;
  durationMonths?: number | null;
  price: number;
  originalPrice?: number | null;
  currency: string;
  isFree: boolean;
  isHot: boolean;
  isPublished: boolean;
  sortOrder: number;
};

export type CourseDetailResponse = CourseListItemResponse & {
  lessonCount: number;
};

export type CourseLessonItemResponse = {
  id: string;
  code?: string | null;
  title: string;
  lessonKind: string;
  shortDescription?: string | null;
  sortOrder: number;
  isPreview: boolean;
  isActive: boolean;
};

export type LessonVideoResponse = {
  id: string;
  title?: string | null;
  videoUrl: string;
  videoProvider?: string | null;
  durationSeconds?: number | null;
  transcriptText?: string | null;
  subtitleUrl?: string | null;
  sortOrder: number;
};

export type LessonTextResponse = {
  id: string;
  title?: string | null;
  contentText?: string | null;
  contentHtml?: string | null;
  attachmentUrl?: string | null;
  sortOrder: number;
};

export type LessonQuizOptionResponse = {
  id: string;
  optionLabel?: string | null;
  optionText: string;
  sortOrder: number;
};

export type LessonQuizQuestionResponse = {
  id: string;
  questionText: string;
  explanationText?: string | null;
  sortOrder: number;
  options: LessonQuizOptionResponse[];
};

export type LessonQuizResponse = {
  id: string;
  title: string;
  description?: string | null;
  passingScore: number;
  timeLimitMinutes?: number | null;
  maxAttempts?: number | null;
  questions: LessonQuizQuestionResponse[];
};

export type LessonDetailResponse = {
  id: string;
  courseId: string;
  code?: string | null;
  title: string;
  lessonKind: string;
  shortDescription?: string | null;
  sortOrder: number;
  isPreview: boolean;
  videos: LessonVideoResponse[];
  texts: LessonTextResponse[];
  quiz?: LessonQuizResponse | null;
};

export type UserCourseResponse = {
  id: string;
  userId: string;
  courseId: string;
  status: string;
  progressPercent: number;
  startedAt?: string | null;
  completedAt?: string | null;
  expiredAt?: string | null;
  course: CourseListItemResponse;
};

export type UserLessonProgressResponse = {
  id: string;
  userId: string;
  lessonId: string;
  status: string;
  progressPercent: number;
  lastVideoId?: string | null;
  lastPositionSeconds?: number | null;
  completedAt?: string | null;
  updatedAt: string;
};

export type UserCourseLessonProgressSummaryResponse = {
  courseId: string;
  courseProgressPercent: number;
  completedLessons: number;
  totalLessons: number;
  currentLessonId?: string | null;
  lessonProgresses: UserLessonProgressResponse[];
};

export type UpdateUserLessonProgressRequest = {
  progressPercent?: number;
  status?: string;
  lastVideoId?: string | null;
  lastPositionSeconds?: number | null;
  markCompleted?: boolean;
};

export type UpdateUserLessonProgressResponse = {
  courseProgressPercent: number;
  completedLessons: number;
  totalLessons: number;
  currentLessonId?: string | null;
  lessonProgress: UserLessonProgressResponse;
};

export type CourseFilters = {
  keyword?: string;
  categoryCode?: string;
  levelCode?: string;
  isFree?: boolean;
  isHot?: boolean;
  isPublished?: boolean | null;
  page?: number;
  pageSize?: number;
};

export type UpdateCourseRequest = {
  productCategoryId: string;
  code: string;
  slug: string;
  title: string;
  shortDescription?: string | null;
  thumbnailUrl?: string | null;
  levelCode?: string | null;
  durationMonths?: number | null;
  price: number;
  originalPrice?: number | null;
  currency: string;
  isFree: boolean;
  isHot: boolean;
  isPublished: boolean;
  sortOrder: number;
};

export type CreateCourseRequest = UpdateCourseRequest;

export type AssignUserCourseRequest = {
  courseId: string;
};

export type UpdateUserCourseProgressRequest = {
  progressPercent: number;
};

export type CreateCourseOrderPaymentRequest = {
  userId: string;
  courseId: string;
};

export type CreateCourseOrderPaymentResponse = {
  orderId: string;
  orderCode: string;
  status: string;
  amount: number;
  currency: string;
  paymentUrl: string;
  expiresAt?: string | null;
};

export type CourseOrderStatusResponse = {
  orderId: string;
  orderCode: string;
  userId: string;
  courseId: string;
  courseTitle: string;
  courseSlug?: string | null;
  status: string;
  amount: number;
  currency: string;
  createdAt: string;
  paidAt?: string | null;
};

export type SubmitLessonQuizAnswerRequest = {
  questionId: string;
  selectedOptionId: string;
};

export type SubmitLessonQuizRequest = {
  answers: SubmitLessonQuizAnswerRequest[];
};

export type VocabularyResponse = {
  id: string;
  kanji: string;
  kana?: string | null;
  meaningVi: string;
  levelCode?: string | null;
  categoryCode?: string | null;
  exampleText?: string | null;
  exampleMeaningVi?: string | null;
  sortOrder: number;
  isActive: boolean;
  isFavorite: boolean;
};

export type UserFavoriteVocabularyResponse = {
  id: string;
  userId: string;
  vocabularyId: string;
  createdAt: string;
  vocabulary: VocabularyResponse;
};

export type VocabularyFilters = {
  keyword?: string;
  levelCode?: string;
  categoryCode?: string;
  userId?: string;
  page?: number;
  pageSize?: number;
};

export type AssignUserFavoriteVocabularyRequest = {
  vocabularyId: string;
};

export type QuizSubmissionQuestionResultResponse = {
  questionId: string;
  selectedOptionId?: string | null;
  correctOptionId: string;
  isCorrect: boolean;
  explanationText?: string | null;
};

export type QuizSubmissionResultResponse = {
  score: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  questionResults: QuizSubmissionQuestionResultResponse[];
};

export type LessonDiscussionAuthorResponse = {
  userId: string;
  displayName: string;
  avatarUrl?: string | null;
  email?: string | null;
};

export type LessonDiscussionItemResponse = {
  id: string;
  lessonId: string;
  userId: string;
  parentId?: string | null;
  content: string;
  likeCount: number;
  replyCount: number;
  isEdited: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  isLikedByCurrentUser: boolean;
  author: LessonDiscussionAuthorResponse;
  replies: LessonDiscussionItemResponse[];
};

export type CreateLessonDiscussionRequest = {
  userId: string;
  content: string;
};

export type ToggleLessonDiscussionLikeRequest = {
  userId: string;
};

export type LessonDiscussionLikeResponse = {
  discussionId: string;
  likeCount: number;
  isLikedByCurrentUser: boolean;
};

export type AdminMetricCardResponse = {
  key: string;
  label: string;
  value: string;
  description: string;
};

export type AdminEndpointDescriptorResponse = {
  label: string;
  method: string;
  endpoint: string;
  description: string;
};

export type AdminModuleDescriptorResponse = {
  code: string;
  label: string;
  description: string;
  endpoints: AdminEndpointDescriptorResponse[];
};

export type AdminManagementOverviewResponse = {
  generatedAtUtc: string;
  cards: AdminMetricCardResponse[];
  modules: AdminModuleDescriptorResponse[];
  totalRevenue?: number;
  totalUsers?: number;
  totalPublishedCourses?: number;
  totalPaidOrders?: number;
};

export type AdminUserCourseManagementItemResponse = {
  userId: string;
  userEmail: string;
  userFullName?: string | null;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  courseSlug?: string | null;
  status: string;
  courseProgressPercent: number;
  startedAt?: string | null;
  completedAt?: string | null;
  expiredAt?: string | null;
  updatedAt: string;
  completedLessons: number;
  totalLessons: number;
  currentLessonId?: string | null;
  currentLessonTitle?: string | null;
  lastVideoId?: string | null;
  lastVideoTitle?: string | null;
  lastPositionSeconds?: number | null;
};

export type AdminUserCourseManagementOverviewResponse = {
  totalCount: number;
  items: AdminUserCourseManagementItemResponse[];
};

export type AdminReportRowResponse = {
  label: string;
  value: string;
  description: string;
};

export type AdminReportSectionResponse = {
  code: string;
  label: string;
  description: string;
  rows: AdminReportRowResponse[];
};

export type AdminReportsOverviewResponse = {
  generatedAtUtc: string;
  cards: AdminMetricCardResponse[];
  sections: AdminReportSectionResponse[];
};

export type AdminStatisticItemResponse = {
  key: string;
  label: string;
  value: number;
  unit: string;
  description: string;
};

export type AdminStatisticsOverviewResponse = {
  generatedAtUtc: string;
  items: AdminStatisticItemResponse[];
};

export type CourseProgressDto = {
  courseId: number;
  courseTitle: string;
  levelCode: string;
  completedLessons: number;
  totalLessons: number;
  progressPercent: number;
};

export type ExamAttemptProgressDto = {
  attemptId: number;
  examTitle: string;
  level: string;
  score: number;
  submittedAt: string;
};

export type RecentActivityDto = {
  description: string;
  createdAt: string;
  type: "lesson" | "vocabulary" | "exam";
};

export type UserProgressDetailResponse = {
  completedLessons: number;
  totalLessons: number;
  savedVocabulariesCount: number;
  averageExamScore: number;
  courseProgresses: CourseProgressDto[];
  examScoreTrend: ExamAttemptProgressDto[];
  recentActivities: RecentActivityDto[];
};
