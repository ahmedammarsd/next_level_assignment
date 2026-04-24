// utils/getHttpError.ts
import { type ApiErrorType } from "../types";

export function getHttpError(err: unknown): ApiErrorType {
  let status = 0;
  // 1. Check if the error is our custom thrown object
  if (err && typeof err === "object" && "status" in err) {
    status = err["status"] as number;
  }
  if (err instanceof Error) {
    if (err.name === "AbortError") {
      status = 504;
    }
  }
  const errors: Record<number, ApiErrorType> = {
    400: { title: "Bad Request", message: "The request was invalid." },
    401: {
      title: "Unauthorized",
      message: "You are not authorized. Please login.",
    },
    403: {
      title: "Forbidden",
      message: "You don't have permission to access this.",
    },
    404: {
      title: "Not Found",
      message: "The requested resource was not found.",
    },
    408: {
      title: "Request Timeout",
      message: "The server timed out waiting for the request.",
    },
    409: {
      title: "Conflict",
      message: "A conflict occurred with the current state.",
    },
    422: {
      title: "Validation Error",
      message: "The submitted data is invalid.",
    },
    429: {
      title: "Too Many Requests",
      message: "You're sending too many requests. Slow down.",
    },
    500: {
      title: "Server Error",
      message: "An internal server error occurred. Try again.",
    },
    502: {
      title: "Bad Gateway",
      message: "Received an invalid response from the server.",
    },
    503: {
      title: "Service Unavailable",
      message: "The server is temporarily unavailable.",
    },
    504: {
      title: "Gateway Timeout",
      message: "The server didn't respond in time.",
    },
  };

  return (
    errors[status] ?? {
      title: "Unknown Error",
      message: "Something went wrong, please try again.",
    }
  );
}
