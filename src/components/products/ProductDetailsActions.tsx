"use client";

import { useState } from "react";
import type { Product } from "@/models/types/product";
import { addCartItem } from "@/services";
import Error from "../ui/error";
import Button from "../ui/button";
import { LocalStorageKeys } from "@/models/enums";
import { useGlobalContext } from "@/store/context";

type ProductDetailsActionsProps = {
  product: Product;
};

export default function ProductDetailsActions({ product }: ProductDetailsActionsProps) {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const { setGetCartData } = useGlobalContext();
  const maxQty = Math.max(1, product.quantity);

  function handleDecrement() {
    setQuantity((prevQuantity) => Math.max(1, prevQuantity - 1));
  }

  function handleIncrement() {
    setQuantity((prevQuantity) => Math.min(maxQty, prevQuantity + 1));
  }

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
        quantity,
      });

      setGetCartData(true);
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {product.quantity === 0 && (
        <p className="text-sm font-medium text-[color-mix(in_oklab,var(--foreground)_55%,transparent_45%)]">
          Sem estoque no momento.
        </p>
      )}

      {product.quantity > 0 && (
        <>
          <p
            className="flex items-center gap-2 text-sm font-medium"
            style={{ color: "var(--color-primary)" }}
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: "var(--color-primary)" }}
              aria-hidden
            />
            {product.quantity} {product.quantity === 1 ? "unidade em estoque" : "unidades em estoque"}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <label htmlFor="produto-quantidade" className="text-sm font-medium text-(--foreground)">
              Quantidade:
            </label>
            <div className="flex items-center overflow-hidden rounded-xl border border-[color-mix(in_oklab,var(--foreground)_12%,transparent_88%)] bg-white">
              <button
                type="button"
                onClick={handleDecrement}
                disabled={quantity <= 1}
                aria-label="Diminuir quantidade"
                className="flex h-11 w-11 shrink-0 items-center justify-center text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] disabled:opacity-40 disabled:hover:bg-transparent focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-inset"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              <input
                id="produto-quantidade"
                type="text"
                inputMode="numeric"
                value={quantity}
                className="h-11 w-14 border-x border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-transparent text-center text-sm font-medium text-(--foreground) [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                aria-label="Quantidade"
                disabled={true}
              />
              <button
                type="button"
                onClick={handleIncrement}
                disabled={quantity >= maxQty}
                aria-label="Aumentar quantidade"
                className="flex h-11 w-11 shrink-0 items-center justify-center text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] disabled:opacity-40 disabled:hover:bg-transparent focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-inset"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </div>

          <Button onClick={() => addToCart(product)} type="button" loading={loading}>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            Adicionar ao carrinho
          </Button>
        </>
      )}

      {error && <Error>{error}</Error>}
    </div>
  );
}
