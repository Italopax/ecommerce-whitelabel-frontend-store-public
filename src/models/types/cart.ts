import { Product } from "./product";

export type CartResponse = {
  id?: string;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
  userId?: string;
  cartItems?: CartItem[];
}

export type CartItem = {
  id: string;
  productId: string;
  cartId: string;
  quantity: number;
  product: Product;
};

/** Payloads para endpoints de carrinho (API). */
export type AddCartItemPayload = {
  productId: string;
  quantity: number;
};

export type ChangeQuantityPayload = {
  cartItemId: string;
  quantity: number;
};

export type RemoveItemPayload = {
  cartItemId: string;
};
