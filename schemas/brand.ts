import { z } from "zod";

import {
  dateStringSchema,
  idSchema,
  imageFileSchema,
  optionalImageFileSchema,
  slugSchema,
} from "./common";

const brandNameFaSchema = z
  .string()
  .trim()
  .min(2, "نام دسته بندی باید حداقل 3 کاراکتر باشد");

const brandNameEnSchema = z
  .string()
  .trim()
  .min(2, "نام دسته بندی باید حداقل 3 کاراکتر باشد");

const brandBaseObjectSchema = z.object({
  id: idSchema,
  nameFa: brandNameFaSchema,
  nameEn: brandNameEnSchema,
  slug: slugSchema,
  image: z.string().trim().min(1),
  imagePublicId: z.string().nullable(),
  createdAt: dateStringSchema,
  updatedAt: dateStringSchema,
});

export const brandSchema = brandBaseObjectSchema;

export const brandCreateSchema = brandBaseObjectSchema
  .omit({
    id: true,
    image: true,
    imagePublicId: true,
    createdAt: true,
    updatedAt: true,
  })
  .extend({
    image: imageFileSchema,
  });

export const brandUpdateSchema = brandCreateSchema.extend({
  image: optionalImageFileSchema,
});

export const brandSummarySchema = brandBaseObjectSchema.pick({
  id: true,
  nameFa: true,
  nameEn: true,
  slug: true,
  image: true,
});
