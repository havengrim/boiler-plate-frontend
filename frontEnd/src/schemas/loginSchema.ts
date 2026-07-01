import { z } from "zod"

export const loginSchema = z.object({
  employeeNumber: z
    .string()
    .regex(/^(?:03-\d{4,5}|\d{4,5})$/, "Employee number must be either '03-' followed by 4 or 5 digits."),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
})

export type LoginSchema = z.infer<typeof loginSchema>