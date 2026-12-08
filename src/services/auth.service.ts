import type { AdminUser, BackendResponse } from "@/types/auth";
import { ApiError } from "./api";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:5000/api/v1";

/**
 * Fetch against the Express backend. Auth lives in httpOnly cookies, so every request
 * sends credentials. On a 401 the request is retried once after refreshing the session.
 */
async function backendFetch<T>(path: string, init: RequestInit = {}, retry = true): Promise<BackendResponse<T>> {
  let res: Response;
  try {
    res = await fetch(`${BACKEND}${path}`, {
      ...init,
      credentials: "include",
      headers: { "Content-Type": "application/json", "X-CSRF-Protection": "1", ...init.headers },
    });
  } catch {
    throw new ApiError("Can't reach the server. Please check your connection and try again.", 0);
  }

  if (res.status === 401 && retry && !path.startsWith("/auth/login") && !path.startsWith("/auth/refresh")) {
    const refreshed = await fetch(`${BACKEND}/auth/refresh`, { method: "POST", credentials: "include" }).catch(() => null);
    if (refreshed?.ok) return backendFetch<T>(path, init, false);
  }

  const body = (await res.json().catch(() => ({}))) as Partial<BackendResponse<T>>;
  if (!res.ok) throw new ApiError(body.message ?? "Something went wrong", res.status);
  return body as BackendResponse<T>;
}

export async function login(email: string, password: string) {
  const res = await backendFetch<{ user: AdminUser }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  return res.data.user;
}

/** Returns the signed-in admin, or null when there is no valid session. */
export async function getCurrentUser(): Promise<AdminUser | null> {
  try {
    const res = await backendFetch<{ user: AdminUser }>("/auth/me");
    return res.data.user;
  } catch (err) {
    if (err instanceof ApiError && (err.status === 401 || err.status === 403)) return null;
    throw err;
  }
}

export async function logout() {
  try {
    await backendFetch("/auth/logout", { method: "POST" });
  } catch {
    // Already signed out / session expired: nothing to revoke.
  }
}
