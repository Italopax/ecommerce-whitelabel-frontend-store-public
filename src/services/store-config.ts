import { getInstance } from "@/utils/instance";
import type { StoreConfigApiResponse } from "@/models/types/store-config";

export async function getStoreConfig(): Promise<StoreConfigApiResponse> {
  const instance = getInstance();

  const { data } = await instance.get("/storeConfig").catch((error) => {
    throw error;
  });

  return data;
}
