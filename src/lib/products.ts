import { cache } from "react";
import { getProductsApi } from "@/services/http";
import type { Product } from "@/models/types/product";

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Camiseta Básica Premium",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    price: 79.9,
    description: "Camiseta de algodão com caimento moderno. Ideal para o dia a dia.",
    stock: 45,
  },
  {
    id: "2",
    name: "Tênis Esportivo Runner",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    price: 299.9,
    description: "Tênis leve e confortável para corridas e atividades físicas. Solado antiderrapante.",
    stock: 25,
  },
  {
    id: "3",
    name: "Mochila Urban Explorer",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    price: 189.9,
    description: "Mochila resistente com múltiplos compartimentos. Perfeita para o dia a dia.",
    stock: 18,
  },
  {
    id: "4",
    name: "Relógio Digital Sport",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    price: 149.9,
    description: "Relógio digital com cronômetro, alarme e resistência à água.",
    stock: 32,
  },
  {
    id: "5",
    name: "Fone Bluetooth Pro",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    price: 399.9,
    description: "Fone com cancelamento de ruído e bateria de longa duração.",
    stock: 12,
  },
  {
    id: "6",
    name: "Calça Jeans Slim Fit",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop",
    price: 179.9,
    description: "Calça jeans slim fit, confortável e versátil.",
    stock: 28,
  },
  {
    id: "7",
    name: "Boné Trucker Classic",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop",
    price: 59.9,
    description: "Boné trucker clássico, estrutura ventilada.",
    stock: 50,
  },
  {
    id: "8",
    name: "Jaqueta Corta-Vento",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop",
    price: 259.9,
    description: "Jaqueta leve corta-vento, ideal para trilhas e dias frescos.",
    stock: 15,
  },
];

function normalizeProducts(raw: unknown): Product[] {
  if (!Array.isArray(raw)) return MOCK_PRODUCTS;
  return raw.map((p: Record<string, unknown>) => ({
    id: String(p.id ?? ""),
    name: String(p.name ?? ""),
    image: typeof p.image === "string" ? p.image : null,
    price: Number(p.price) || 0,
    description: typeof p.description === "string" ? p.description : undefined,
    stock: Math.max(0, Number(p.stock) || 0),
  }));
}

/**
 * Lista produtos (mock). Integração com API ignorada por enquanto.
 */
export const getProducts = cache(async (): Promise<Product[]> => {
  try {
    const data = await getProductsApi();
    const normalized = normalizeProducts(data);
    return normalized.length > 0 ? normalized : MOCK_PRODUCTS;
  } catch {
    return MOCK_PRODUCTS;
  }
});

/**
 * Busca um produto por id. Retorna null se não encontrado.
 */
export const getProduct = cache(async (id: string): Promise<Product | null> => {
  const list = await getProducts();
  return list.find((p) => p.id === id) ?? null;
});
