import { z } from "zod";

import { couponSchema } from "@/schemas/coupon";

import type { Id, ISODateString, Money } from "./common";

export type CouponType = "fixed" | "percentage";

/**
 * Persisted coupon data serialized for application use.
 * This represents the actual Coupon model fields.
 */
export interface Coupon {
  id: Id;
  code: string;
  type: CouponType;
  value: number;
  minPurchase: Money;
  maxDiscount: Money | null;
  usedCount: number;
  expiresAt: ISODateString | null;
  isActive: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

/**
 * Raw input received from forms or API requests.
 */
export type CreateCouponInput = z.input<typeof couponSchema>;

/**
 * Data after successful Zod validation.
 * Note that expiresAt is a Date after z.coerce.date().
 */
export type CreateCouponData = z.output<typeof couponSchema>;

/**
 * PUT currently validates the complete coupon object,
 * so this is not a Partial type.
 */
export type UpdateCouponInput = CreateCouponInput;

export type UpdateCouponData = CreateCouponData;

/**
 * Smaller representation for coupon lists.
 */
export type CouponSummary = Pick<
  Coupon,
  "id" | "code" | "type" | "value" | "isActive" | "expiresAt"
>;