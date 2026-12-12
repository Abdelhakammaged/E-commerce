import { AxiosError } from "axios";

// Nest sends errors as { message: string } for thrown exceptions and
// { message: string[] } for validation errors.
export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (!(error instanceof AxiosError)) return fallback;

  if (!error.response) {
    return "Cannot reach the server. Is the backend running?";
  }

  const message = (error.response.data as { message?: string | string[] })
    ?.message;

  if (Array.isArray(message) && message.length > 0) return message.join(". ");
  if (typeof message === "string" && message) return message;

  return fallback;
}
