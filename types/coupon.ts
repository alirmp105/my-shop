import { z } from "zod";

import { couponSchema } from "@/schemas/coupon";

import type { Id, ISODateString, Money } from "./common";

export type CouponType = "fixed" | "percentage";

export interface Coupon {
  id: Id;
  code: string;
  type: CouponType;
  value: number;
  minPurchase: Money;
  maxDiscount: Money | null;
  usageLimit: number | null;
  usedCount: number;
  expiresAt: ISODateString | null;
  isActive: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

type CouponSchemaOutput = z.infer<typeof couponSchema>;

export type CreateCouponInput = Omit<CouponSchemaOutput, "expiresAt"> & {
  expiresAt?: ISODateString | null;
};

export type UpdateCouponInput = CreateCouponInput;

export interface CouponSummary {
  id: Id;
  code: string;
  type: CouponType;
  value: number;
  isActive: boolean;
  expiresAt: ISODateString | null;
}
