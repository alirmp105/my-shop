import { z } from "zod";

import {
  dateStringSchema,
  idSchema,
  imageFileSchema,
  optionalImageFileSchema,
} from "./common";

export const heroImageSchema = z.object({
  url: z.string().trim().min(1),
  publicId: z.string().trim().min(1),
  type: z.string().trim().min(1).default("image"),
});

export const heroButtonSchema = z.object({
  text: z.string().trim().min(1, "متن دکمه الزامی است"),
  href: z.string().trim().min(1, "لینک دکمه الزامی است"),
});

const heroBaseObjectSchema = z.object({
  id: idSchema,
  title: z.string().trim().min(2, "عنوان حداقل باید ۲ کاراکتر باشد"),
  subtitle: z.string().trim().min(2, "زیرعنوان حداقل باید ۲ کاراکتر باشد"),
  image: heroImageSchema,
  button: heroButtonSchema,
  order: z.number().int().min(0),
  isActive: z.boolean(),
  startAt: dateStringSchema.nullable(),
  endAt: dateStringSchema.nullable(),
  createdAt: dateStringSchema,
  updatedAt: dateStringSchema,
});

export const heroSchema = heroBaseObjectSchema;

// Hero forms submit `datetime-local` values and API form-data may carry
// empty strings, so coercion is intentionally limited to this input boundary.
const optionalDateInputSchema = z.preprocess(
  (value) =>
    value === "" || value === null || value === undefined ? undefined : value,
  z.coerce.date().optional(),
);

const heroInputBaseSchema = heroBaseObjectSchema
  .omit({
    id: true,
    image: true,
    button: true,
    order: true,
    isActive: true,
    startAt: true,
    endAt: true,
    createdAt: true,
    updatedAt: true,
  })
  .extend({
    buttonText: heroButtonSchema.shape.text,
    buttonHref: heroButtonSchema.shape.href,
    // FormData delivers numbers as strings.
    order: z.coerce.number().int().min(0).default(0),
    isActive: z.boolean().default(true),
    startAt: optionalDateInputSchema,
    endAt: optionalDateInputSchema,
  });

type HeroDateRangeInput = {
  startAt?: Date | null;
  endAt?: Date | null;
};

const withDateRange = <T extends z.ZodType<HeroDateRangeInput>>(schema: T) =>
  schema.superRefine((data, ctx) => {
    if (data.startAt && data.endAt && data.endAt < data.startAt) {
      ctx.addIssue({
        code: "custom",
        path: ["endAt"],
        message: "زمان پایان باید بعد از زمان شروع باشد",
      });
    }
  });

export const heroCreateSchema = withDateRange(
  heroInputBaseSchema.extend({
    image: imageFileSchema,
  }),
);

export const heroUpdateSchema = withDateRange(
  heroInputBaseSchema.extend({
    image: optionalImageFileSchema,
  }),
);

export const heroSummarySchema = heroBaseObjectSchema.pick({
  id: true,
  title: true,
  subtitle: true,
  image: true,
  button: true,
  order: true,
  isActive: true,
});
