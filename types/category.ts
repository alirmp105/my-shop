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

export type CreateCategoryInput = z.infer<typeof categoryCreateSchema>;

export type UpdateCategoryInput = z.infer<typeof categoryUpdateSchema>;

export interface CategorySummary {
  id: Id;
  nameFa: string;
  nameEn: string;
  slug: string;
  image: string;
  isActive: boolean;
}
