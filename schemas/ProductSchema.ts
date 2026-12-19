// Backwards-compatible path used by route handlers, ProductForm, and
// types/product.ts. Existing consumers validate create/update input, so
// `productSchema` here intentionally aliases the input schema; the entity
// schema lives in `./product`.
export {
  createProductSchema as productSchema,
  createProductSchema,
  updateProductSchema,
  productImageSchema,
  productSpecificationSchema,
  productCategoryRefSchema,
  productBrandRefSchema,
  productSummarySchema,
} from "./product";
