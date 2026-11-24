import { z } from "zod";

export const createSpecialtySchema = z.object({
  title: z
    .string()
    .min(1, "Specialty title is required")
    .max(100, "Title must be less than 100 characters")
    .trim(),

  description: z.string().optional().optional(),

  icon: z
    .string()
    .max(255, "Icon must be less than 255 characters")
    .optional()
    .optional(),
});
