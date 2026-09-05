export type {
  LoginRequest,
  RegisterRequest,
  UpdateProfileRequest,
  AuthResponse,
  ProfileResponse,
  ProfileCharacterDto,
  ProfileDetailResponse,
  ProductCategoryResponse,
  CourseListItemResponse,
  CourseDetailResponse,
  CourseLessonItemResponse,
  LessonVideoResponse,
  LessonTextResponse,
  LessonQuizOptionResponse,
  LessonQuizQuestionResponse,
  LessonQuizResponse,
  LessonDetailResponse,
  UserCourseResponse,
  UserLessonProgressResponse,
  UserCourseLessonProgressSummaryResponse,
  CourseFilters,
  CreateCourseOrderPaymentRequest,
  CreateCourseOrderPaymentResponse,
  CourseOrderStatusResponse,
  AssignUserCourseRequest,
  UpdateUserCourseProgressRequest,
  UpdateUserLessonProgressRequest,
  UpdateUserLessonProgressResponse,
  VocabularyResponse,
  UserFavoriteVocabularyResponse,
  VocabularyFilters,
  AssignUserFavoriteVocabularyRequest,
  SubmitLessonQuizAnswerRequest,
  SubmitLessonQuizRequest,
  QuizSubmissionQuestionResultResponse,
  QuizSubmissionResultResponse,
  LessonDiscussionAuthorResponse,
  LessonDiscussionItemResponse,
  CreateLessonDiscussionRequest,
  ToggleLessonDiscussionLikeRequest,
  LessonDiscussionLikeResponse,
  UserProgressDetailResponse,
} from "@/shared/types/api";

export { login, register, forgotPassword } from "@/services/api/auth";
export { getProfile, updateProfile, uploadProfileAvatar, getUserProgress, changePassword } from "@/services/api/users";
export { getCharacters } from "@/services/api/profile-characters";
export { getProductCategories } from "@/services/api/product-categories";
export { getCourses, getCourseDetail, getCourseLessons, createCourse, updateCourse, deleteCourse } from "@/services/api/courses";
export { createCourseOrderPayment, getCourseOrderStatus, getUserCourseOrders } from "@/services/api/payments";
export { getLessonDetail } from "@/services/api/lessons";
export { getUserCourses, getUserCourseDetail, assignUserCourse, updateUserCourseProgress } from "@/services/api/user-courses";
export { getUserCourseLessonProgressSummary, updateUserLessonProgress } from "@/services/api/user-lesson-progress";
export { getVocabularies, getVocabularyDetail, getFavoriteVocabularies, addFavoriteVocabulary, removeFavoriteVocabulary } from "@/services/api/vocabularies";
export { submitLessonQuiz } from "@/services/api/lesson-quiz-attempts";
export {
  getLessonDiscussions,
  createLessonDiscussion,
  createLessonDiscussionReply,
  likeLessonDiscussion,
  unlikeLessonDiscussion,
} from "@/services/api/lesson-discussions";
