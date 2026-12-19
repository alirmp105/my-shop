import { z } from "zod";

import { dateStringSchema, idSchema, moneySchema } from "./common";

export const cartProductImageSchema = z.object({
  url: z.string().trim().min(1),
  isPrimary: z.boolean(),
});

export const cartProductSummarySchema = z.object({
  id: idSchema,
  name: z.string(),
  slug: z.string(),
  price: moneySchema,
  stock: z.number().int().min(0),
  images: z.array(cartProductImageSchema),
});

export const cartItemSchema = z.object({
  product: idSchema,
  quantity: z.number().int().min(1),
  price: moneySchema,
});

export const populatedCartItemSchema = z.object({
  product: cartProductSummarySchema,
  quantity: z.number().int().min(1),
  price: moneySchema,
});

const cartBaseObjectSchema = z.object({
  id: idSchema,
  user: idSchema,
  items: z.array(cartItemSchema),
  totalPrice: moneySchema,
  createdAt: dateStringSchema,
  updatedAt: dateStringSchema,
});

export const cartSchema = cartBaseObjectSchema;

export const populatedCartSchema = cartBaseObjectSchema
  .omit({
    items: true,
  })
  .extend({
    items: z.array(populatedCartItemSchema),
  });

export const cartSummarySchema = z.object({
  items: z.array(populatedCartItemSchema),
  totalPrice: moneySchema,
  itemsCount: z.number().int().min(0),
});

export const cartItemInputSchema = z.object({
  productId: idSchema,
  quantity: z.number().int().min(1),
});

export const createCartItemSchema = cartItemInputSchema;

export const updateCartItemSchema = cartItemInputSchema;
