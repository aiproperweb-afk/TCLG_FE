import type { ContactFormValues } from "@/schemas/contact.schema";
import { apiFetch } from "./api";

export function submitContact(values: ContactFormValues, captcha: { token: string; answer: string }) {
  return apiFetch<{ ok: true }>("/api/contact", {
    method: "POST",
    body: JSON.stringify({
      ...values,
      phone: `+91 ${values.phone}`,
      captchaToken: captcha.token,
      captchaAnswer: captcha.answer,
    }),
  });
}
