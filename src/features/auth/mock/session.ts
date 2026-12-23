// TEMPORARY: simulates the backend session. In production the session is an httpOnly cookie that
// JavaScript never touches, and passwords are hashed by the backend and never stored client-side.
import type { AuthUser, RegisterRequest } from "../types";

const SESSION_KEY = "obirent.mock.session";
const ACCOUNTS_KEY = "obirent.mock.accounts";

interface MockAccount {
  user: AuthUser;
  password: string;
}

const demoAccount: MockAccount = {
  user: { id: "u9", name: "Demo User", email: "demo@obirent.com", role: "user" },
  password: "Password@123",
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: mock simply won't persist */
  }
}

const storedAccounts = () => read<MockAccount[]>(ACCOUNTS_KEY, []);
const allAccounts = () => [demoAccount, ...storedAccounts()];

export const getMockSessionUser = () => read<AuthUser | null>(SESSION_KEY, null);

export function mockLogin(email: string, password: string): AuthUser | null {
  const match = allAccounts().find((a) => a.user.email === email && a.password === password);
  if (!match) return null;
  write(SESSION_KEY, match.user);
  return match.user;
}

export function mockRegister({ name, email, password }: RegisterRequest): AuthUser | "EMAIL_TAKEN" {
  if (allAccounts().some((a) => a.user.email === email)) return "EMAIL_TAKEN";
  const user: AuthUser = { id: `u${Date.now()}`, name, email, role: "user" };
  write(ACCOUNTS_KEY, [...storedAccounts(), { user, password }]);
  write(SESSION_KEY, user);
  return user;
}

export function mockLogout() {
  if (typeof window !== "undefined") window.localStorage.removeItem(SESSION_KEY);
}