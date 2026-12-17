import type { ApiError } from "@/lib/http/api-client";
import { extractValidationErrors } from "@/lib/http/api-error";

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function mapFieldErrors(details: unknown): Record<string, string> {
  const rawErrors = extractValidationErrors(details);
  const mapped: Record<string, string> = {};

  for (const [key, messages] of Object.entries(rawErrors)) {
    if (messages.length > 0) {
      mapped[key.toLowerCase()] = messages[0];
    }
  }

  return mapped;
}

export function resolveSubmissionError(
  error: unknown,
  fallbackMessage: string,
): { message: string; fieldErrors: Record<string, string>; code?: string } {
  if (error && typeof error === "object" && "status" in error && "userMessage" in error) {
    const apiError = error as ApiError;
    return {
      message: apiError.userMessage,
      fieldErrors: apiError.status === 400 ? mapFieldErrors(apiError.details) : {},
      code: apiError.code,
    };
  }

  if (error instanceof Error && error.message.startsWith("Falta configurar")) {
    return { message: error.message, fieldErrors: {} };
  }

  return { message: fallbackMessage, fieldErrors: {} };
}
