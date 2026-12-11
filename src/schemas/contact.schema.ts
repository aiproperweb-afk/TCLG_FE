import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(254),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9\s-]{7,15}$/, "Please enter a valid phone number"),
  service: z.string().trim().min(1, "Please select a service").max(100),
  message: z.string().trim().max(1000).optional(),
  website: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
