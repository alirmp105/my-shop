import { z } from "zod";

import { loginSchema, registerSchema } from "@/schemas/auth";

import type { Id, ISODateString } from "./common";

export type UserRole = "user" | "admin";

export interface User {
  id: Id;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export type RegisterInput = z.infer<typeof registerSchema>;

export type LoginInput = z.infer<typeof loginSchema>;

export type CreateUserInput = Omit<RegisterInput, "confirmPassword">;

export interface UpdateUserInput {
  name?: string;
  email?: string;
  password?: string;
  role?: UserRole;
  isActive?: boolean;
}

export interface UserSummary {
  id: Id;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
}
