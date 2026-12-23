const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

/** Reads `{ message }` from an RTK Query error. The backend error envelope will use the same field. */
export function getErrorMessage(error: unknown, fallback = "Something went wrong. Please try again."): string {
  if (isObject(error) && isObject(error.data) && typeof error.data.message === "string") {
    return error.data.message;
  }
  return fallback;
}

export function getErrorStatus(error: unknown): number | undefined {
  return isObject(error) && typeof error.status === "number" ? error.status : undefined;
}