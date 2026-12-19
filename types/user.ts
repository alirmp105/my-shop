import { z } from "zod";

import { loginSchema, registerSchema } from "@/schemas/auth";

import type { Id, ISODateString } from "./common";

export type UserRole = "user" | "admin";

/**
 * Public user data.
 * Password is intentionally excluded.
 */
export interface User {
  id: Id;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

/**
 * Data received from registration and login forms.
 * Uses z.input because these types describe raw input.
 */
export type RegisterInput = z.input<typeof registerSchema>;

export type LoginInput = z.input<typeof loginSchema>;

/**
 * Data after successful Zod validation.
 */
export type RegisterData = z.output<typeof registerSchema>;

export type LoginData = z.output<typeof loginSchema>;

/**
 * Data required to create a user.
 * confirmPassword is only needed for registration validation.
 */
export type CreateUserInput = Omit<RegisterInput, "confirmPassword">;

/**
 * User update input.
 * Administrative fields are included because this type
 * can also be used for admin-side user management.
 */
export interface UpdateUserInput {
  name?: string;
  email?: string;
  password?: string;
  role?: UserRole;
  isActive?: boolean;
}

/**
 * A smaller representation of User for lists and summaries.
 */
export type UserSummary = Pick<
  User,
  "id" | "name" | "email" | "role" | "isActive"
>;