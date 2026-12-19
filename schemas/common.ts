import { z } from "zod";

export const idSchema = z
  .string()
  .regex(/^[a-f\d]{24}$/i, "شناسه معتبر نیست");

export const moneySchema = z
  .number()
  .finite()
  .min(0, "مبلغ نمی‌تواند منفی باشد");

export const slugSchema = z
  .string()
  .trim()
  .min(2, "اسلاگ الزامی است");

export const dateStringSchema = z
  .string()
  .datetime({ message: "تاریخ باید به فرمت ISO باشد" });

// File inputs arrive from browser FormData, never from JSON payloads.
export const imageFileSchema = z.instanceof(File, {
  message: "انتخاب تصویر الزامی است",
});

export const optionalImageFileSchema = imageFileSchema.optional();

// Query-string values arrive as strings, so coercion is limited to this boundary.
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
});
