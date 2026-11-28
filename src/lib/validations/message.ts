import { z } from "zod";

export const updateMessageSchema = z.object({
  isRead: z.boolean(),
});

export type UpdateMessageInput = z.infer<typeof updateMessageSchema>;
