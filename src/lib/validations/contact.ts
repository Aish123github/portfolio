import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(80, "Name must be 80 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(5, "Please write a message of at least 5 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
});

export type ContactFormInput = z.infer<typeof contactSchema>;
