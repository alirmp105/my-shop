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

/**
 * Product as exposed by the application/API.
 * MongoDB ObjectIds and Date values are serialized before reaching this type.
 */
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

/**
 * Validated product data produced by productSchema.
 * This is the schema output (after coercion/defaults), not the raw request body.
 */
export type CreateProductInput = z.output<typeof productSchema>;

/**
 * The current project uses the same validation schema for create and update.
 * Split this into a partial/update-specific schema if the API semantics change.
 */
export type UpdateProductInput = z.output<typeof productSchema>;

export interface ProductSummary {
  id: Id;
  name: string;
  slug: string;
  price: Money;
  stock: number;
  primaryImage: string | null;
  category: Pick<ProductCategoryRef, "id" | "nameFa" | "slug"> | null;
}