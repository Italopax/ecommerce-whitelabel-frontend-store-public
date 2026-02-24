import { cache } from "react";
import type { Order } from "@/models/types/order";

const MOCK_ORDERS: Order[] = [
  {
    id: "PED-001",
    createdAt: "2024-01-14",
    status: "entregue",
    deliveredAt: "2024-01-19",
    items: [
      {
        productId: "1",
        name: "Camiseta Básica Premium",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        quantity: 2,
        unitPrice: 79.9,
      },
      {
        productId: "2",
        name: "Tênis Esportivo Runner",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
        quantity: 1,
        unitPrice: 299.9,
      },
    ],
    subtotal: 459.7,
    freight: 20,
    total: 479.7,
    address: "Av. Paulista, 1000 - Apto 42 · Bela Vista · São Paulo - SP · 01310-100",
    paymentSummary: "Cartão de crédito **** 1234",
  },
  {
    id: "PED-002",
    createdAt: "2024-01-19",
    status: "enviado",
    items: [
      {
        productId: "3",
        name: "Mochila Urban Explorer",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
        quantity: 1,
        unitPrice: 189.9,
      },
    ],
    subtotal: 189.9,
    freight: 15,
    total: 204.9,
    address: "Av. Brigadeiro Faria Lima, 3477 · Itaim Bibi · São Paulo - SP · 04538-132",
    paymentSummary: "PIX",
  },
  {
    id: "PED-003",
    createdAt: "2024-01-21",
    status: "confirmado",
    items: [
      {
        productId: "5",
        name: "Fone Bluetooth Pro",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        quantity: 1,
        unitPrice: 399.9,
      },
      {
        productId: "6",
        name: "Calça Jeans Slim Fit",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop",
        quantity: 1,
        unitPrice: 179.9,
      },
    ],
    subtotal: 579.8,
    freight: 20,
    total: 599.8,
    address: "Av. Paulista, 1000 - Apto 42 · Bela Vista · São Paulo - SP · 01310-100",
    paymentSummary: "Cartão de crédito **** 5678",
  },
];

function formatOrderDate(iso: string): string {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export const getOrders = cache(async (): Promise<Order[]> => {
  return [...MOCK_ORDERS].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
});

export const getOrder = cache(async (id: string): Promise<Order | null> => {
  const list = await getOrders();
  return list.find((o) => o.id === id) ?? null;
});

export { formatOrderDate };
