// Intentionally minimal. Do not extend with response shapes until the backend contract exists.
export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface ApiErrorShape {
  status: number | string;
  message: string;
}