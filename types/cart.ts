import type { Id, ISODateString, Money } from "./common";

/**
 * Cart item with an unpopulated product reference.
 */
export interface CartItem {
  product: Id;
  quantity: number;
  price: Money;
}

/**
 * Raw cart structure.
 * Product references are represented by their IDs.
 */
export interface Cart {
  id: Id;
  user: Id;
  items: CartItem[];
  totalPrice: Money;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

/**
 * Product image data required by cart-related UI.
 */
export interface CartProductImage {
  url: string;
  isPrimary: boolean;
}

/**
 * Limited product data required when displaying a cart.
 */
export interface CartProductSummary {
  id: Id;
  name: string;
  slug: string;
  price: Money;
  stock: number;
  images: CartProductImage[];
}

/**
 * Cart item after populating its product reference.
 */
export interface PopulatedCartItem {
  product: CartProductSummary;
  quantity: number;
  price: Money;
}

/**
 * Cart after populating its product references.
 */
export interface PopulatedCart extends Omit<Cart, "items"> {
  items: PopulatedCartItem[];
}

/**
 * Input for adding or changing a cart item.
 */
export interface CreateCartItemInput {
  productId: Id;
  quantity: number;
}

export interface UpdateCartItemInput {
  productId: Id;
  quantity: number;
}

/**
 * Simplified cart data for UI consumption.
 */
export interface CartSummary {
  items: PopulatedCartItem[];
  totalPrice: Money;
  itemsCount: number;
}