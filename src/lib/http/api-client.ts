import { ApiError, type ApiErrorPayload } from "./api-error";

const TOKEN_STORAGE_KEY = "trycatchers.authToken";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

export type ApiRequestOptions = Omit<RequestInit, "body"> & {
  /** Pass a token explicitly when it is not stored in this browser. */
  token?: string | null;
  /** JSON value to send as the request body. */
  body?: BodyInit | Record<string, unknown> | unknown[] | null;
};

export function setAuthToken(token: string): void {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } catch {
      // Storage may be disabled; callers can still pass the token per request.
    }
  }
}

export function clearAuthToken(): void {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      // Ignore unavailable browser storage.
    }
  }
}

function getStoredAuthToken(): string | null {
  if (typeof window === "undefined") return null;

  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

function isBodyInit(body: unknown): body is BodyInit {
  return (
    typeof body === "string" ||
    (typeof FormData !== "undefined" && body instanceof FormData) ||
    (typeof URLSearchParams !== "undefined" && body instanceof URLSearchParams) ||
    (typeof Blob !== "undefined" && body instanceof Blob) ||
    (typeof ArrayBuffer !== "undefined" && body instanceof ArrayBuffer)
  );
}

async function parseError(response: Response): Promise<ApiError> {
  let payload: ApiErrorPayload = {};

  try {
    const value: unknown = await response.json();
    if (value && typeof value === "object") {
      payload = value as ApiErrorPayload;
    }
  } catch {
    // Some infrastructure errors have an empty or non-JSON response body.
  }

  return new ApiError({ ...payload, status: response.status });
}

/** Shared fetch wrapper for the API contract used by the app. */
export async function apiRequest<T>(
  path: string,
  { token, headers: requestHeaders, body, ...init }: ApiRequestOptions = {},
): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error("Falta configurar NEXT_PUBLIC_API_URL para conectarse con la API.");
  }

  const normalizedPath = path.replace(/^\/+/, "");
  const url = `${API_BASE_URL}/${normalizedPath}`;
  const headers = new Headers(requestHeaders);
  const hasBody = body !== undefined && body !== null;

  if (hasBody && !isBodyInit(body) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const authToken = token === undefined ? getStoredAuthToken() : token;
  if (authToken) headers.set("Authorization", `Bearer ${authToken}`);

  const response = await fetch(url, {
    ...init,
    headers,
    body: hasBody ? (isBodyInit(body) ? body : JSON.stringify(body)) : undefined,
  });

  if (!response.ok) throw await parseError(response);
  if (response.status === 204) return undefined as T;

  const responseText = await response.text();
  if (!responseText) return undefined as T;

  return JSON.parse(responseText) as T;
}

export const apiClient = {
  get<T>(path: string, options?: Omit<ApiRequestOptions, "method" | "body">) {
    return apiRequest<T>(path, { ...options, method: "GET" });
  },
  post<T>(path: string, body?: ApiRequestOptions["body"], options?: Omit<ApiRequestOptions, "method" | "body">) {
    return apiRequest<T>(path, { ...options, method: "POST", body });
  },
  put<T>(path: string, body?: ApiRequestOptions["body"], options?: Omit<ApiRequestOptions, "method" | "body">) {
    return apiRequest<T>(path, { ...options, method: "PUT", body });
  },
  patch<T>(path: string, body?: ApiRequestOptions["body"], options?: Omit<ApiRequestOptions, "method" | "body">) {
    return apiRequest<T>(path, { ...options, method: "PATCH", body });
  },
  delete<T>(path: string, options?: Omit<ApiRequestOptions, "method" | "body">) {
    return apiRequest<T>(path, { ...options, method: "DELETE" });
  },
};

export { ApiError };
