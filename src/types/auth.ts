export type Role = "admin";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

/** Envelope returned by every backend endpoint. */
export interface BackendResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors?: { field?: string; message: string }[];
}
