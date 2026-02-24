"use client";

import Image from "next/image";
import type { Product } from "@/models/types/product";
import ProductAddButton from "@/components/products/ProductAddButton";
import { formatPrice } from "@/utils";
import CustomLink from "../ui/link";
import Error from "../ui/error";
import { useEffect, useState } from "react";
import { addCartItem } from "@/services";
import { LocalStorageKeys, PublicRoutes } from "@/models/enums";
import { useGlobalContext } from "@/store/context";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { setGetCartData } = useGlobalContext();

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  async function addToCart(product: Product) {
    setLoading(true);
    setError('');
    
    try {
      const loggedUser = localStorage.getItem(LocalStorageKeys.ACCESS_TOKEN) || localStorage.getItem(LocalStorageKeys.REFRESH_TOKEN);
      if (!loggedUser) {
        setError('Você precisa estar logado para adicionar produtos ao carrinho');
        setLoading(false);
        return;
      }

      await addCartItem({
        productId: product.id,
        quantity: 1,
      });
      setGetCartData(true);
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const loggedUser = localStorage.getItem(LocalStorageKeys.ACCESS_TOKEN) || localStorage.getItem(LocalStorageKeys.REFRESH_TOKEN);

    if (loggedUser) {
      setGetCartData(true);
    }
  }, []);

  return (
    <article
      className="flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md"
      style={{
        borderColor: "color-mix(in oklab, var(--foreground) 8%, transparent)",
      }}
    >
      <CustomLink href={`${PublicRoutes.PRODUCTS}/${product.id}`} className="flex min-h-0 flex-1 flex-col transition hover:opacity-95">
        <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-[color-mix(in_oklab,var(--foreground)_4%,transparent_96%)]">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              width={400}
              height={400}
              className="h-full w-full object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <svg
                className="h-16 w-16 text-[color-mix(in_oklab,var(--foreground)_20%,transparent_80%)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14"
                />
              </svg>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-4">
          <h2 className="mb-2 line-clamp-2 text-base font-semibold text-(--foreground)">
            {product.name}
          </h2>
          <p
            className="mt-auto text-xl font-bold"
            style={{ color: "var(--color-primary)" }}
          >
            {formatPrice(Number(product.price))}
          </p>
        </div>
      </CustomLink>

      <div className="px-4 pb-4">
        <ProductAddButton
          product={product}
          onAdd={addToCart}
          label="Adicionar"
          loading={loading}
        />
      </div>

      {error && <Error>{error}</Error>}
    </article>
  );
}
