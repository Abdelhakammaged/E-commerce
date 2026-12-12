import api from "@/lib/api";
import { clearTokens, setTokens } from "@/lib/cookies";
import type { LoginValues, RegisterValues } from "@/schemas/auth";

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

// Shape returned by GET /users/me (the backend's findById select).
export type CurrentUser = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  avatar: string | null;
  role: "ADMIN" | "CUSTOMER" | "SUPER_ADMIN" | "MANAGER";
  createdAt: string;
  updatedAt: string;
};

export async function login(payload: LoginValues): Promise<AuthTokens> {
  const { data } = await api.post<AuthTokens>("/auth/login", payload);
  setTokens(data.accessToken, data.refreshToken);
  return data;
}

export async function register(values: RegisterValues): Promise<AuthTokens> {
  // confirmPassword is only a form check, and an empty phone is left out
  // instead of being saved as "".
  const { confirmPassword: _confirmPassword, phone, ...rest } = values;
  void _confirmPassword;

  const { data } = await api.post<AuthTokens>("/auth/register", {
    ...rest,
    ...(phone ? { phone } : {}),
  });
  setTokens(data.accessToken, data.refreshToken);
  return data;
}

export async function logout(): Promise<void> {
  try {
    await api.post("/auth/logout");
  } catch {
    // The server may be down or the token may already be expired.
    // Either way the user asked to log out, so the local tokens go.
  } finally {
    clearTokens();
  }
}

export async function getMe(): Promise<CurrentUser> {
  const { data } = await api.get<CurrentUser>("/users/me");
  return data;
}
