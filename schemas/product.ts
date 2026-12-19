import { z } from "zod";

import {
  dateStringSchema,
  idSchema,
  moneySchema,
  slugSchema,
} from "./common";

export const productSpecificationSchema = z.object({
  key: z.string().trim().min(1, "نام مشخصه الزامی است"),
  value: z.string().trim().min(1, "مقدار مشخصه الزامی است"),
});

export const productImageSchema = z.object({
  url: z.string().trim().min(1, "آدرس تصویر الزامی است"),
  isPrimary: z.boolean(),
  publicId: z.string().nullable(),
});

export const productCategoryRefSchema = z.object({
  id: idSchema,
  nameFa: z.string(),
  nameEn: z.string(),
  slug: slugSchema,
});

export const productBrandRefSchema = z.object({
  id: idSchema,
  nameFa: z.string(),
  nameEn: z.string(),
  slug: slugSchema,
});

const productBaseObjectSchema = z.object({
  id: idSchema,
  name: z
    .string()
    .min(3, "نام محصول باید حداقل ۳ کاراکتر باشد")
    .trim(),
  slug: slugSchema.min(3, "Slug باید حداقل ۳ کاراکتر باشد"),
  description: z.string().max(5000, "توضیحات خیلی طولانی است"),
  price: moneySchema.min(1, "قیمت باید حداقل ۱ باشد"),
  stock: z
    .number()
    .int("موجودی باید عدد صحیح باشد")
    .min(0, "موجودی نمی‌تواند منفی باشد"),
  category: idSchema,
  brand: idSchema.nullable(),
  images: z.array(productImageSchema),
  views: z.number().int().min(0),
  specifications: z.array(productSpecificationSchema),
  createdAt: dateStringSchema,
  updatedAt: dateStringSchema,
});

export const productSchema = productBaseObjectSchema.superRefine(
  (data, ctx) => {
    if (data.images.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["images"],
        message: "حداقل یک تصویر برای محصول الزامی است",
      });
      return;
    }

    const primaryCount = data.images.filter((image) => image.isPrimary).length;
    if (primaryCount !== 1) {
      ctx.addIssue({
        code: "custom",
        path: ["images"],
        message: "محصول باید دقیقاً یک تصویر اصلی داشته باشد",
      });
    }
  },
);

export const createProductSchema = productBaseObjectSchema
  .omit({
    id: true,
    images: true,
    views: true,
    createdAt: true,
    updatedAt: true,
  })
  .extend({
    // Forms and FormData submit price/stock as strings.
    price: z.coerce.number().min(1, "قیمت باید حداقل ۱ باشد"),
    stock: z.coerce
      .number()
      .int("موجودی باید عدد صحیح باشد")
      .min(0, "موجودی نمی‌تواند منفی باشد"),
    description: z
      .string()
      .max(5000, "توضیحات خیلی طولانی است")
      .default(""),
    brand: idSchema.or(z.literal("")).optional(),
    specifications: z.array(productSpecificationSchema).default([]),
  });

export const updateProductSchema = createProductSchema;

export const productSummarySchema = z.object({
  id: idSchema,
  name: productBaseObjectSchema.shape.name,
  slug: productBaseObjectSchema.shape.slug,
  price: productBaseObjectSchema.shape.price,
  stock: productBaseObjectSchema.shape.stock,
  primaryImage: z.string().nullable(),
  category: productCategoryRefSchema
    .pick({ id: true, nameFa: true, slug: true })
    .nullable(),
});
