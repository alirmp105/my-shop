import { z } from "zod";

import {
  heroCreateSchema,
  heroUpdateSchema,
} from "@/schemas/heroSchema";

import type { Id, ISODateString } from "./common";

/**
 * Hero image data stored in the database.
 */
export interface HeroImage {
  url: string;
  publicId: string;
  type: string;
}

/**
 * Hero button data stored in the database.
 */
export interface HeroButton {
  text: string;
  href: string;
}

/**
 * Public application representation of a Hero.
 * Dates are serialized as ISO strings.
 */
export interface Hero {
  id: Id;
  title: string;
  subtitle: string;
  image: HeroImage;
  button: HeroButton;
  order: number;
  isActive: boolean;
  startAt: ISODateString | null;
  endAt: ISODateString | null;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

/**
 * Raw input received when creating a Hero.
 */
export type CreateHeroInput = z.input<typeof heroCreateSchema>;

/**
 * Validated data after parsing the create input.
 */
export type CreateHeroData = z.output<typeof heroCreateSchema>;

/**
 * Raw input received when updating a Hero.
 */
export type UpdateHeroInput = z.input<typeof heroUpdateSchema>;

/**
 * Validated data after parsing the update input.
 */
export type UpdateHeroData = z.output<typeof heroUpdateSchema>;

/**
 * Smaller representation for Hero lists.
 */
export type HeroSummary = Pick<
  Hero,
  "id" | "title" | "subtitle" | "image" | "button" | "order" | "isActive"
>;