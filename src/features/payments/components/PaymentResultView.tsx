"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { getCourseOrderStatus } from "@/services/api/payments";
import type { CourseOrderStatusResponse } from "@/shared/types/api";

const moneyFormatter = new Intl.NumberFormat("vi-VN");

type DisplayState = "success" | "pending" | "failed";

function PaymentBadge({ state }: { state: DisplayState }) {
  const className =
    state === "success"
      ? "bg-[#dcfce7] text-[#166534]"
      : state === "pending"
        ? "bg-[#fef3c7] text-[#92400e]"
        : "bg-[#fee2e2] text-[#991b1b]";
  const label = state === "success" ? "Thanh toán thành công" : state === "pending" ? "Đang chờ xác nhận" : "Thanh toán chưa thành công";

  return <span className={`inline-flex rounded-full px-3 py-1 text-[12px] font-bold ${className}`}>{label}</span>;
}

function resolveDisplayState(order: CourseOrderStatusResponse | null, fallbackResultCode: string | null): DisplayState {
  if (order?.status === "paid") {
    return "success";
  }

  if (order?.status === "pending") {
    return "pending";
  }

  if (order?.status && ["failed", "cancelled", "expired", "refunded"].includes(order.status)) {
    return "failed";
  }

  if (fallbackResultCode === "cancelled" || fallbackResultCode === "failed" || fallbackResultCode === "invalid_checksum") {
    return "failed";
  }

  return "pending";
}

function resolveMessage(state: DisplayState, order: CourseOrderStatusResponse | null, fallbackMessage: string | null) {
  if (state === "success") {
    return "Giao dịch đã được xác nhận. Bạn có thể bắt đầu vào khóa học ngay bây giờ.";
  }

  if (state === "failed") {
    return fallbackMessage ?? "Thanh toán chưa hoàn tất. Bạn có thể quay lại khóa học để tạo giao dịch mới.";
  }

  if (order?.status === "pending") {
    return "Hệ thống đang chờ IPN từ VNPAY. Trang sẽ tự cập nhật trong chốc lát.";
  }

  return fallbackMessage ?? "Đơn hàng đã được ghi nhận. Hệ thống đang đồng bộ kết quả thanh toán.";
}

export function PaymentResultView() {
  const searchParams = useSearchParams();
  const [order, setOrder] = useState<CourseOrderStatusResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [refreshTick, setRefreshTick] = useState(0);

  const orderId = searchParams.get("orderId");
  const fallbackResultCode = searchParams.get("resultCode");
  const fallbackMessage = searchParams.get("message");

  useEffect(() => {
    let cancelled = false;

    async function loadOrder() {
      if (!orderId) {
        setIsLoading(false);
        return;
      }

      try {
        if (!cancelled) {
          setErrorMessage("");
          if (refreshTick === 0) {
            setIsLoading(true);
          }
        }

        const result = await getCourseOrderStatus(orderId);
        if (!cancelled) {
          setOrder(result);
        }
      } catch (error) {
        if (!cancelled) {
          const message = error instanceof Error ? error.message : "Không thể tải trạng thái đơn hàng.";
          setErrorMessage(message);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadOrder();

    return () => {
      cancelled = true;
    };
  }, [orderId, refreshTick]);

  useEffect(() => {
    if (!orderId || order?.status !== "pending" || refreshTick >= 4) {
      return;
    }

    const timer = window.setTimeout(() => {
      setRefreshTick((current) => current + 1);
    }, 1800);

    return () => {
      window.clearTimeout(timer);
    };
  }, [order?.status, orderId, refreshTick]);

  const displayState = useMemo(
    () => resolveDisplayState(order, fallbackResultCode),
    [fallbackResultCode, order],
  );
  const displayMessage = useMemo(
    () => resolveMessage(displayState, order, fallbackMessage),
    [displayState, fallbackMessage, order],
  );
  const continueHref = order?.courseSlug ? `/khoa-hoc/${order.courseSlug}` : "/khoa-hoc";

  if (isLoading) {
    return (
      <main className="min-h-[calc(100svh-76px)] bg-[linear-gradient(180deg,#f7fff3_0%,#eef6ff_100%)]">
        <section className="mx-auto max-w-[980px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="h-[340px] animate-pulse rounded-[30px] bg-white/80 shadow-[0_18px_48px_rgba(15,23,42,0.08)]" />
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100svh-76px)] bg-[linear-gradient(180deg,#f7fff3_0%,#eef6ff_100%)]">
      <section className="mx-auto max-w-[980px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[30px] bg-white shadow-[0_20px_54px_rgba(15,23,42,0.10)]">
          <div className="bg-[linear-gradient(135deg,#57cd58_0%,#0f766e_100%)] px-6 py-7 text-white sm:px-8">
            <p className="text-[12px] font-black uppercase tracking-[0.18em]">Kết quả thanh toán VNPAY Sandbox</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <h1 className="text-[28px] font-black tracking-[-0.03em]">Kết quả đơn hàng khóa học</h1>
              <PaymentBadge state={displayState} />
            </div>
            <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-white/92">{displayMessage}</p>
          </div>

          <div className="grid gap-6 px-6 py-7 sm:px-8 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div className="space-y-5">
              <div className="rounded-[24px] border border-[#e5edf5] bg-[#fbfdff] p-5">
                <p className="text-[12px] font-black uppercase tracking-[0.16em] text-[#0f766e]">Thông tin đơn hàng</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[18px] bg-white px-4 py-3">
                    <p className="text-[12px] font-bold uppercase text-[#7b8798]">Mã đơn hàng</p>
                    <p className="mt-1 text-[16px] font-black text-[#20324a]">{order?.orderCode ?? searchParams.get("orderCode") ?? "--"}</p>
                  </div>
                  <div className="rounded-[18px] bg-white px-4 py-3">
                    <p className="text-[12px] font-bold uppercase text-[#7b8798]">Trạng thái</p>
                    <p className="mt-1 text-[16px] font-black capitalize text-[#20324a]">{order?.status ?? fallbackResultCode ?? "--"}</p>
                  </div>
                  <div className="rounded-[18px] bg-white px-4 py-3">
                    <p className="text-[12px] font-bold uppercase text-[#7b8798]">Khóa học</p>
                    <p className="mt-1 text-[16px] font-black text-[#20324a]">{order?.courseTitle ?? "Đang cập nhật"}</p>
                  </div>
                  <div className="rounded-[18px] bg-white px-4 py-3">
                    <p className="text-[12px] font-bold uppercase text-[#7b8798]">Số tiền</p>
                    <p className="mt-1 text-[16px] font-black text-[#20324a]">
                      {order ? `${moneyFormatter.format(order.amount)} ${order.currency}` : "--"}
                    </p>
                  </div>
                </div>

                {errorMessage ? (
                  <div className="mt-4 rounded-[18px] border border-[#fecaca] bg-[#fff1f2] px-4 py-3 text-[14px] text-[#991b1b]">
                    {errorMessage}
                  </div>
                ) : null}
              </div>

              <div className="rounded-[24px] border border-[#e5edf5] bg-white p-5">
                <p className="text-[12px] font-black uppercase tracking-[0.16em] text-[#0f766e]">Lưu ý</p>
                <div className="mt-4 space-y-3 text-[15px] leading-7 text-[#304257]">
                  <p>Nếu trạng thái còn đang chờ xác nhận, bạn chỉ cần giữ nguyên trang hoặc bấm làm mới trạng thái sau vài giây.</p>
                  <p>Khi hệ thống xác nhận thành công, quyền học sẽ được cấp tự động theo đơn thanh toán này.</p>
                  <p>Nếu giao dịch thất bại hoặc bị hủy, bạn có thể quay lại trang khóa học để tạo giao dịch mới.</p>
                </div>
              </div>
            </div>

            <aside className="space-y-4">
              <div className="rounded-[24px] bg-[#f4fbf6] p-5">
                <p className="text-[12px] font-black uppercase tracking-[0.16em] text-[#0f766e]">Tiếp theo</p>
                <div className="mt-4 space-y-3">
                  <Link
                    href={continueHref}
                    className="inline-flex w-full items-center justify-center rounded-full bg-[#ff7a1a] px-4 py-3 text-[14px] font-black uppercase tracking-[0.04em] text-white transition hover:brightness-105"
                  >
                    Quay lại khóa học
                  </Link>
                  <button
                    type="button"
                    onClick={() => setRefreshTick((current) => current + 1)}
                    className="inline-flex w-full items-center justify-center rounded-full border border-[#cfe2d4] bg-white px-4 py-3 text-[14px] font-black uppercase tracking-[0.04em] text-[#14532d] transition hover:bg-[#f7fff9]"
                  >
                    Làm mới trạng thái
                  </button>
                  <Link
                    href="/dashboard/profile"
                    className="inline-flex w-full items-center justify-center rounded-full border border-[#d6e0eb] bg-[#fbfdff] px-4 py-3 text-[14px] font-black uppercase tracking-[0.04em] text-[#20324a] transition hover:bg-white"
                  >
                    Về trang cá nhân
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
