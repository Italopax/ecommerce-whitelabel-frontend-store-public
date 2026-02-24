import { getInstance } from "@/utils/instance";
import type { AddressPayload, AddressResponse } from "@/models/types/address";

export async function createAddress(payload: AddressPayload) {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.post("/address", payload).catch((error) => {
    throw error;
  });

  return data;
}

export async function updateAddress(id: string, payload: AddressPayload) {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.put(`/address/${id}`, payload).catch((error) => {
    throw error;
  });

  return data;
}

export async function deleteAddress(id: string) {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.delete(`/address/${id}`).catch((error) => {
    throw error;
  });

  return data;
}

export async function listAddresses(): Promise<AddressResponse[]> {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.get("/address/all").catch((error) => {
    throw error;
  });

  return data;
}
