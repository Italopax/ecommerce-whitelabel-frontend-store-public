import { getInstance } from "@/utils/instance";
import type { CreatePaymentPayload } from "@/models/types/payment";

export async function createPayment(payload: CreatePaymentPayload) {
  const instance = getInstance({ useToken: true });

  await instance.post("/payment", payload).catch((error) => {
    throw error;
  });
}
