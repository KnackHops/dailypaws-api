import z from "zod";

export const email = z.email("Email must be valid").toLowerCase().trim();
export const password = z
  .string()
  .min(6, "Password must be 6 characters or more")
  .regex(/\S/, "Password cannot contain whitespace")
  .regex(/^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{}|;':",./<>?]+$/, "Password contains invalid characters. Only letters, numbers, and common special characters (!@#$%^&*()_+-=[]{}|;':\",./<>?) are allowed");

export const userSchema = z.object({
  id: z.int(),
  email: z.email(),
  name: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

const userCore = {
  email,
  password,
  name: z.string().trim().nullable(),
};

export const createUserSchema = z.object({
  ...userCore,
});

export type UserSchema = z.infer<typeof userSchema>;
export type CreateUserSchema = z.infer<typeof userSchema>;
