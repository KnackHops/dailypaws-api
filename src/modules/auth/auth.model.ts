import z from "zod";
import { email, password } from "../user/user.model";

export const loginSchema = z.object({
  username: email,
  password,
});

export type LoginSchema = z.infer<typeof loginSchema>;
export interface Payload {
  id: number;
  email: string;
}
