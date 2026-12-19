import { z } from "zod";

import {
  dateStringSchema,
  idSchema,
  imageFileSchema,
  optionalImageFileSchema,
  slugSchema,
} from "./common";

const categoryNameFaSchema = z
  .string()
  .trim()
  .min(2, "نام دسته بندی باید حداقل 2 کاراکتر باشد");

const categoryNameEnSchema = z
  .string()
  .trim()
  .min(2, "نام انگلیسی دسته بندی باید حداقل 2 کاراکتر باشد");

const categoryBaseObjectSchema = z.object({
  id: idSchema,
  nameFa: categoryNameFaSchema,
  nameEn: categoryNameEnSchema,
  slug: slugSchema,
  image: z.string().trim().min(1),
  imagePublicId: z.string().nullable(),
  isActive: z.boolean(),
  createdAt: dateStringSchema,
  updatedAt: dateStringSchema,
});

export const categorySchema = categoryBaseObjectSchema;

export const categoryCreateSchema = categoryBaseObjectSchema
  .omit({
    id: true,
    slug: true,
    image: true,
    imagePublicId: true,
    createdAt: true,
    updatedAt: true,
  })
  .extend({
    image: imageFileSchema,
  });

export const categoryUpdateSchema = categoryCreateSchema.extend({
  image: optionalImageFileSchema,
});

export const categorySummarySchema = categoryBaseObjectSchema.pick({
  id: true,
  nameFa: true,
  nameEn: true,
  slug: true,
  image: true,
  isActive: true,
});
