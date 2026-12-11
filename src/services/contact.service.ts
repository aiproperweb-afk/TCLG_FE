import type { ContactFormValues } from "@/schemas/contact.schema";
import { ENV } from "@/config/env.config";
import { apiFetch } from "./api";

export function submitContact(values: ContactFormValues) {
  return apiFetch<{ success: true; message: string; data: { id: string } }>(`${ENV.backendUrl}/contact`, {
    method: "POST",
    body: JSON.stringify({ ...values, phone: `+91 ${values.phone}` }),
  });
}
