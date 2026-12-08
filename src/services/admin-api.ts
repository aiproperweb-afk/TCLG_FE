/** Authenticated requests to the backend. The session lives in an HTTP-only cookie. */
import { ENV } from '@/config/env.config';

export class AdminRequestError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly issues: { field: string; message: string }[] = [],
  ) {
    super(message);
    this.name = 'AdminRequestError';
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  json?: unknown;
  file?: File;
}

const buildRequest = ({ method = 'GET', json, file }: RequestOptions): RequestInit => {
  const headers: Record<string, string> = {};
  // The backend requires this header on changes made with the cookie.
  if (method !== 'GET') headers['X-CSRF-Protection'] = '1';
  if (json !== undefined) headers['Content-Type'] = 'application/json';
  if (file) headers['Content-Type'] = file.type;

  return {
    method,
    headers,
    credentials: 'include',
    cache: 'no-store',
    body: file ?? (json === undefined ? undefined : JSON.stringify(json)),
  };
};

/** Renews the 15-minute access token from the refresh cookie. */
const refreshSession = async () => {
  try {
    const res = await fetch(`${ENV.backendUrl}/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'X-CSRF-Protection': '1' },
    });
    return res.ok;
  } catch {
    return false;
  }
};

export async function adminRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const send = () => fetch(`${ENV.cmsApiUrl}${path}`, buildRequest(options));

  let response: Response;
  try {
    response = await send();
    // A long editing session outlives the access token: renew it once and retry.
    if (response.status === 401 && (await refreshSession())) response = await send();
  } catch {
    throw new AdminRequestError(
      'The server could not be reached. Check that the backend is running and that its CORS_ORIGIN includes this website.',
      0,
    );
  }

  const body = (await response.json().catch(() => null)) as {
    message?: string;
    errors?: { field: string; message: string }[];
    data?: T;
  } | null;

  if (!response.ok) {
    throw new AdminRequestError(
      body?.message ?? `Request failed (${response.status})`,
      response.status,
      body?.errors,
    );
  }
  return body?.data as T;
}

/** A sentence describing any failure, including the first rejected field. */
export const describeError = (error: unknown) => {
  if (!(error instanceof AdminRequestError)) return 'Something went wrong. Please try again.';
  if (error.status === 401) {
    return 'Your session has expired. Sign in again in another tab, then retry. Your changes are still here.';
  }
  const [issue] = error.issues;
  return issue ? `${error.message}: ${issue.field} – ${issue.message}` : error.message;
};
