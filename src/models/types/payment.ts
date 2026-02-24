/**
 * Tipos de payload para endpoints de pagamento (API).
 */

export type CreatePaymentPayload = {
  addressId: string;
};

export type PaymentMethod = "pix" | "cartao";
