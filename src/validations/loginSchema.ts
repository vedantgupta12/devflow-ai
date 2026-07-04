import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Please Enter a Valid Email"),
  password: z
    .string()
    .min(8, "Password should be of minimum 3 Characters")
    .max(20, "Password should be of Maximum 20 Characters"),
});
