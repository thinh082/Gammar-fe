import { request } from "@/services/api/client";
import type {
  CourseOrderStatusResponse,
  CreateCourseOrderPaymentRequest,
  CreateCourseOrderPaymentResponse,
} from "@/shared/types/api";

export function createCourseOrderPayment(payload: CreateCourseOrderPaymentRequest) {
  return request<CreateCourseOrderPaymentResponse>("/api/payments/vnpay/course-orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getCourseOrderStatus(orderId: string) {
  return request<CourseOrderStatusResponse>(`/api/payments/course-orders/${orderId}`);
}

export function getUserCourseOrders(userId: string) {
  return request<CourseOrderStatusResponse[]>(`/api/payments/users/${userId}/course-orders`);
}
