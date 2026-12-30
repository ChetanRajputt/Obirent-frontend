export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  durationDays: number;
  listingLimit: number;
  isActive: boolean;
  createdAt: string;
}

export type SubscriptionPlanInput = Omit<SubscriptionPlan, "id" | "createdAt">;

export interface UserSubscription {
  id: string;
  startsAt: string;
  expiresAt: string;
  plan: Omit<SubscriptionPlan, "isActive" | "createdAt">;
}

interface ApiResponse<T> {
  success: true;
  data: T;
}

export type { ApiResponse };
