const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://audrina-subultimate-ghostily.ngrok-free.dev";
const DEFAULT_REQUEST_ERROR = "Khong the hoan tat yeu cau. Vui long thu lai.";
const NETWORK_ERROR_MESSAGE = "Khong the ket noi may chu. Vui long thu lai.";

function extractErrorMessage(rawText: string) {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return DEFAULT_REQUEST_ERROR;
  }

  try {
    const parsed = JSON.parse(trimmed) as {
      message?: string;
      title?: string;
      error?: string;
    };

    return parsed.message || parsed.title || parsed.error || trimmed;
  } catch {
    return trimmed;
  }
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  const headers = new Headers(init?.headers ?? {});
  const method = (init?.method ?? "GET").toUpperCase();
  const hasBody = init?.body != null;
  const isFormDataBody = typeof FormData !== "undefined" && init?.body instanceof FormData;

  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }

  // Bypass ngrok free browser interstitial warning page which causes CORS failures
  if (!headers.has("ngrok-skip-browser-warning")) {
    headers.set("ngrok-skip-browser-warning", "true");
  }

  // Avoid forcing application/json on GET/HEAD requests because that triggers a CORS preflight.
  if (hasBody && !isFormDataBody && method !== "GET" && method !== "HEAD" && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers,
    });
  } catch (error) {
    const message = error instanceof Error && error.message && error.message !== "Failed to fetch" ? error.message : NETWORK_ERROR_MESSAGE;
    throw new Error(message);
  }

  if (!response.ok) {
    throw new Error(extractErrorMessage(await response.text()));
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}
