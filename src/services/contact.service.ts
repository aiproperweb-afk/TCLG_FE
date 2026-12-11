import type { ContactFormValues } from "@/schemas/contact.schema";
import { apiFetch } from "./api";

export function submitContact(values: ContactFormValues) {
  return apiFetch<{ ok: true }>("/api/contact", {
    method: "POST",
    body: JSON.stringify({ ...values, phone: `+91 ${values.phone}` }),
  });
}
