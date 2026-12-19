import { z } from "zod";

import { brandCreateSchema, brandUpdateSchema } from "@/schemas/brandSchema";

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

export type CreateBrandInput = z.infer<typeof brandCreateSchema>;

export type UpdateBrandInput = z.infer<typeof brandUpdateSchema>;

export interface BrandSummary {
  id: Id;
  nameFa: string;
  nameEn: string;
  slug: string;
  image: string;
}
