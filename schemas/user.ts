import { z } from "zod";

import { dateStringSchema, idSchema } from "./common";

const userNameSchema = z
  .string()
  .trim()
  .min(2, "نام باید حداقل 2 کاراکتر باشد")
  .max(100, "نام بیش از حد طولانی است");

const userEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("ایمیل معتبر نیست");

const userPasswordSchema = z
  .string()
  .min(8, "رمز عبور باید حداقل 8 کاراکتر باشد")
  .max(100, "رمز عبور بیش از حد طولانی است");

export const userRoleSchema = z.enum(["user", "admin"]);

const userBaseObjectSchema = z.object({
  id: idSchema,
  name: userNameSchema,
  email: userEmailSchema,
  role: userRoleSchema,
  isActive: z.boolean(),
  createdAt: dateStringSchema,
  updatedAt: dateStringSchema,
});

export const userSchema = userBaseObjectSchema;

const userInputBaseSchema = userBaseObjectSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const createUserSchema = userInputBaseSchema
  .omit({
    role: true,
    isActive: true,
  })
  .extend({
    password: userPasswordSchema,
  });

export const registerSchema = createUserSchema
  .extend({
    confirmPassword: z.string().min(1, "تکرار رمز عبور الزامی است"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "رمزهای عبور یکسان نیستند",
    path: ["confirmPassword"],
  });

export const loginSchema = createUserSchema
  .pick({
    email: true,
  })
  .extend({
    password: z.string().min(1, "رمز عبور الزامی است"),
  });

export const updateUserSchema = userInputBaseSchema
  .partial()
  .extend({
    password: userPasswordSchema.optional(),
  });

export const userSummarySchema = userBaseObjectSchema.pick({
  id: true,
  name: true,
  email: true,
  role: true,
  isActive: true,
});
