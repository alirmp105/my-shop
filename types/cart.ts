import type { Id, ISODateString, Money } from "./common";

export interface CartItem {
  product: Id;
  quantity: number;
  price: Money;
}

export interface Cart {
  id: Id;
  user: Id;
  items: CartItem[];
  totalPrice: Money;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface CartProductImage {
  url: string;
  isPrimary: boolean;
}

export interface CartProductSummary {
  id: Id;
  name: string;
  slug: string;
  price: Money;
  stock: number;
  images: CartProductImage[];
}

export interface PopulatedCartItem {
  product: CartProductSummary;
  quantity: number;
  price: Money;
}

export interface CreateCartItemInput {
  productId: Id;
  quantity: number;
}

export interface UpdateCartItemInput {
  productId: Id;
  quantity: number;
}

export interface CartSummary {
  items: PopulatedCartItem[];
  totalPrice: Money;
  itemsCount: number;
}
