export const TOAST_EVENT = "toast:show";

export type ToastType = "success" | "error" | "warning";

export function showToast(type: ToastType, message: string) {
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: { type, message } }));
}
