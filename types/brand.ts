import { z } from "zod";

import {
  brandCreateSchema,
  brandUpdateSchema,
} from "@/schemas/brandSchema";

import type { Id, ISODateString } from "./common";

export interface Brand {
  id: Id;
  nameFa: string;
  nameEn: string;
  slug: string;
  image: string;
  imagePublicId: string | null;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export type CreateBrandInput = z.input<typeof brandCreateSchema>;
export type CreateBrandData = z.output<typeof brandCreateSchema>;

export type UpdateBrandInput = z.input<typeof brandUpdateSchema>;
export type UpdateBrandData = z.output<typeof brandUpdateSchema>;

export type BrandSummary = Pick<
  Brand,
  "id" | "nameFa" | "nameEn" | "slug" | "image"
>;