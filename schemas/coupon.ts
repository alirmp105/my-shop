import { z } from "zod";

import { dateStringSchema, idSchema, moneySchema } from "./common";

const couponCodeSchema = z
  .string()
  .trim()
  .min(3, "کد تخفیف باید حداقل 3 کاراکتر باشد")
  .max(50, "کد تخفیف بیش از حد طولانی است")
  .transform((value) => value.toUpperCase());

export const couponTypeSchema = z.enum(["fixed", "percentage"], {
  message: "نوع تخفیف معتبر نیست",
});

const couponBaseObjectSchema = z.object({
  id: idSchema,
  code: couponCodeSchema,
  type: couponTypeSchema,
  value: z.number().positive("مقدار تخفیف باید بیشتر از صفر باشد"),
  minPurchase: moneySchema,
  maxDiscount: moneySchema.nullable(),
  usedCount: z.number().int().min(0),
  expiresAt: dateStringSchema.nullable(),
  isActive: z.boolean(),
  createdAt: dateStringSchema,
  updatedAt: dateStringSchema,
});

type CouponRuleInput = {
  type: "fixed" | "percentage";
  value: number;
  maxDiscount?: number | null;
};

const withCouponRules = <T extends z.ZodType<CouponRuleInput>>(schema: T) =>
  schema.superRefine((data, ctx) => {
    if (data.type === "percentage" && data.value > 100) {
      ctx.addIssue({
        code: "custom",
        path: ["value"],
        message: "درصد تخفیف نمی‌تواند بیشتر از 100 باشد",
      });
    }

    if (
      data.maxDiscount !== null &&
      data.maxDiscount !== undefined &&
      data.type === "fixed"
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["maxDiscount"],
        message: "حداکثر تخفیف فقط برای تخفیف درصدی استفاده می‌شود",
      });
    }
  });

export const couponSchema = withCouponRules(couponBaseObjectSchema);

const couponBaseInputSchema = couponBaseObjectSchema
  .omit({
    id: true,
    usedCount: true,
    createdAt: true,
    updatedAt: true,
  })
  .extend({
    // Forms and JSON bodies can carry numeric strings for these fields.
    value: z.coerce.number().positive("مقدار تخفیف باید بیشتر از صفر باشد"),
    minPurchase: z.coerce.number().min(0).default(0),
    maxDiscount: z.coerce.number().positive().nullable().optional(),
    usageLimit: z.coerce.number().int().positive().nullable().optional(),
    // The coupon form calendar supplies a Date; JSON requests supply an ISO string.
    expiresAt: z.coerce.date().nullable().optional(),
    isActive: z.boolean().default(true),
  });

export const createCouponSchema = withCouponRules(couponBaseInputSchema);

export const updateCouponSchema = createCouponSchema;

export const couponSummarySchema = couponBaseObjectSchema.pick({
  id: true,
  code: true,
  type: true,
  value: true,
  isActive: true,
  expiresAt: true,
});
