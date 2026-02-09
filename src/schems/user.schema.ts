import { z } from "zod";

export const userSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" }),

 email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Please provide a valid email address" }),

  age: z
    .number()
    .int({ message: "Age must be an integer" })
    .positive({ message: "Age must be greater than 0" })
});
