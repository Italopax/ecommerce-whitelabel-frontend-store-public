import { AddressResponse } from "@/models/types";

export function formatPrice(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function formatAddress(address: AddressResponse): string {
  const sections = [
    [address.street, address.number].filter(Boolean).join(", "),
    address.complement,
    address.neighborhood,
    [address.city, address.state].filter(Boolean).join(" - "),
    address.zipCode,
  ].filter(Boolean);

  return sections.join(" · ");
}