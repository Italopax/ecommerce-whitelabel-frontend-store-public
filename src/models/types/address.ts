/**
 * Tipos de endereço para API (payload e resposta).
 * Convenção da API: street, number, neighborhood, city, state, zipCode.
 */

import { BaseModel } from "./base";

export type AddressPayload = {
  id?: string;
  street: string;
  number: string;
  neighborhood: string;
  complement?: string;
  city: string;
  state: string;
  zipCode: string;
};

export type AddressResponse = BaseModel & AddressPayload & {
  id: string;
};
