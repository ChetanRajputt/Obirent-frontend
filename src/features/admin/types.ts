export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "user";
  isBlocked: boolean;
  createdAt: string;
}

interface ApiResponse<T> {
  success: true;
  data: T;
}

export type { ApiResponse };
