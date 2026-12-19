import { z } from "zod";

import { dateStringSchema, idSchema } from "./common";

export const reviewStatusSchema = z.enum([
  "pending",
  "approved",
  "rejected",
]);

const reviewBaseObjectSchema = z.object({
  id: idSchema,
  productId: idSchema,
  userId: idSchema,
  rating: z
    .number()
    .int()
    .min(1, "امتیاز الزامی است")
    .max(5, "امتیاز باید حداکثر 5 باشد"),
  title: z
    .string()
    .trim()
    .max(100, "عنوان نمی‌تواند بیشتر از 100 کاراکتر باشد")
    .nullable(),
  comment: z
    .string()
    .trim()
    .min(10, "متن نظر باید حداقل 20 کاراکتر باشد")
    .max(500, "متن نظر بیش از حد طولانی است!"),
  status: reviewStatusSchema,
  createdAt: dateStringSchema,
  updatedAt: dateStringSchema,
});

export const reviewSchema = reviewBaseObjectSchema;

const reviewInputBaseSchema = reviewBaseObjectSchema
  .pick({
    rating: true,
    comment: true,
  })
  .extend({
    // Review forms/inputs may send numeric strings.
    rating: z.coerce
      .number()
      .int()
      .min(1, "امتیاز الزامی است")
      .max(5, "امتیاز باید حداکثر 5 باشد"),
    title: z
      .string()
      .trim()
      .max(100, "عنوان نمی‌تواند بیشتر از 100 کاراکتر باشد")
      .optional(),
  });

export const createReviewSchema = reviewInputBaseSchema;

export const updateReviewSchema = reviewInputBaseSchema
  .partial()
  .extend({
    status: reviewStatusSchema.optional(),
  });

export const reviewSummarySchema = reviewBaseObjectSchema.pick({
  id: true,
  userId: true,
  rating: true,
  title: true,
  comment: true,
  createdAt: true,
});
