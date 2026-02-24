import { getInstance } from "@/utils/instance";
import type {
  CartItem,
  AddCartItemPayload,
  ChangeQuantityPayload,
  RemoveItemPayload,
  CartResponse,
} from "@/models/types/cart";

export async function addCartItem(payload: AddCartItemPayload) {
  const instance = getInstance({ useToken: true });

  await instance.post("/cart/add-item", payload).catch((error) => {
    throw error;
  });
}

export async function changeCartItemQuantity(payload: ChangeQuantityPayload) {
  const instance = getInstance({ useToken: true });

  await instance.patch("/cart/change-quantity", payload).catch((error) => {
    throw error;
  });
}

export async function removeCartItem(payload: RemoveItemPayload) {
  const instance = getInstance({ useToken: true });

  await instance.delete("/cart/remove-item", { data: payload }).catch((error) => {
    throw error;
  });
}

export async function listCartItems(): Promise<CartResponse> {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.get("/cart").catch((error) => {
    throw error;
  });

  return data;
}
