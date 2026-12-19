import { z } from "zod";

import {
  categoryCreateSchema,
  categoryUpdateSchema,
} from "@/schemas/categorySchema";

import type { Id, ISODateString } from "./common";

export interface Category {
  id: Id;
  nameFa: string;
  nameEn: string;
  slug: string;
  image: string;
  imagePublicId: string | null;
  isActive: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export type CreateCategoryInput = z.input<
  typeof categoryCreateSchema
>;

export type CreateCategoryData = z.output<
  typeof categoryCreateSchema
>;

export type UpdateCategoryInput = z.input<
  typeof categoryUpdateSchema
>;

export type UpdateCategoryData = z.output<
  typeof categoryUpdateSchema
>;

export type CategorySummary = Pick<
  Category,
  "id" | "nameFa" | "nameEn" | "slug" | "image" | "isActive"
>;