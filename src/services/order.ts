import { getInstance } from "@/utils/instance";
import type { Order } from "@/models/types/order";

export async function getOrderById(id: string): Promise<Order> {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.get(`/order/${id}`).catch((error) => {
    throw error;
  });

  return data;
}

export async function listMyOrders(): Promise<Order[]> {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.get("/order").catch((error) => {
    throw error;
  });

  return data;
}
