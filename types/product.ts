import { z } from "zod";

import { productSchema } from "@/schemas/ProductSchema";

import type { Id, ISODateString, Money } from "./common";

export interface ProductImage {
  url: string;
  isPrimary: boolean;
  publicId: string | null;
}

export interface ProductSpecification {
  key: string;
  value: string;
}

export interface ProductCategoryRef {
  id: Id;
  nameFa: string;
  nameEn: string;
  slug: string;
}

export interface ProductBrandRef {
  id: Id;
  nameFa: string;
  nameEn: string;
  slug: string;
}

export interface Product {
  id: Id;
  name: string;
  slug: string;
  description: string;
  price: Money;
  stock: number;
  category: Id;
  brand: Id | null;
  images: ProductImage[];
  views: number;
  specifications: ProductSpecification[];
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export type CreateProductInput = z.infer<typeof productSchema>;

export type UpdateProductInput = z.infer<typeof productSchema>;

export interface ProductSummary {
  id: Id;
  name: string;
  slug: string;
  price: Money;
  stock: number;
  primaryImage: string | null;
  category: Pick<ProductCategoryRef, "id" | "nameFa" | "slug"> | null;
}
