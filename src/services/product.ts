import { getInstance } from "@/utils/instance";
import type { Product } from "@/models/types/product";

export async function getProductById(id: string): Promise<Product> {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.get(`/product/details/${id}`).catch((error) => {
    throw error;
  });

  return data;
}

export async function listProducts(): Promise<Product[]> {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.get("/product/list").catch((error) => {
    throw error;
  });

  return data;
}
