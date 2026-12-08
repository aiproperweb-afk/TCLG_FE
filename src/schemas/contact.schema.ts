import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9\s-]{7,15}$/, "Please enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().trim().max(1000).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
