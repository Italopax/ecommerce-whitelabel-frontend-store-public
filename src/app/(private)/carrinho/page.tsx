"use client";

import Link from "next/link";
import CartItemRow from "@/components/cart/cartItemRow";
import { formatPrice } from "@/utils";
import { useEffect, useState } from "react";
import { CartItem } from "@/models/types";
import { listCartItems } from "@/services";
import { useGlobalContext } from "@/store/context";
import Error from "@/components/ui/error";

export default function CartPage() {
  const { storeConfig, setCartData } = useGlobalContext();

  const [cartItemsList, setCartItemsList] = useState<CartItem[]>([]);
  const [productsTotalValue, setProductsTotalValue] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  const [error, setError] = useState<string | null>(null);

  async function getCartData() {
    const cartDataResponse = await listCartItems();
    setCartItemsList(cartDataResponse.cartItems!);
    setCartData(cartDataResponse);

    const productsValue = cartDataResponse.cartItems!.reduce((total, cartItem) => {
      return total + Number(cartItem.product.price) * cartItem.quantity;
    }, 0);

    setProductsTotalValue(productsValue);
    setTotalAmount(productsValue + Number(storeConfig.shippingFee));
  }

  useEffect(() => {
    getCartData();
  }, [storeConfig]);

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="mb-8 text-2xl font-bold text-(--foreground) sm:text-3xl">
        Carrinho de Compras
      </h1>

      <div className={`grid gap-8 ${cartItemsList.length > 0 ? "lg:grid-cols-6 lg:gap-12" : ""}`}>
        <div className={cartItemsList.length > 0 ? "lg:col-span-4" : ""}>
          {cartItemsList.length === 0 ? (
            <div
              className="rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white p-12 text-center"
            >
              <p className="mb-6 text-[color-mix(in_oklab,var(--foreground)_60%,transparent_40%)]">
                Seu carrinho está vazio.
              </p>
              <Link
                href="/produtos"
                className="inline-flex items-center justify-center gap-2 rounded-xl py-3 px-6 text-sm font-semibold text-white transition hover:opacity-95"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                Continuar comprando
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {cartItemsList.map((cartItem) => (
                <CartItemRow key={cartItem.productId} item={cartItem} setError={setError} getCartData={getCartData} />
              ))}
            </ul>
          )}

          {error && (
            <Error>{error}</Error>
          )}
        </div>

        {cartItemsList.length > 0 && (
        <div className="lg:col-span-2">
          <div
            className="sticky top-24 rounded-2xl border border-[color-mix(in_oklab,var(--color-primary)_20%,transparent_80%)] p-6"
            style={{
              backgroundColor: "color-mix(in oklab, white 98%, var(--color-secondary))",
            }}
          >
            <h2 className="mb-5 text-lg font-semibold text-(--foreground)">
              Resumo do Pedido
            </h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                  Subtotal
                </dt>
                <dd className="font-medium text-(--foreground)">
                  {formatPrice(productsTotalValue)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                  Taxa de entrega
                </dt>
                <dd className="font-medium text-(--foreground)">
                  {formatPrice(Number(storeConfig.shippingFee))}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] pt-3">
                <dt className="font-semibold text-(--foreground)">Total</dt>
                <dd
                  className="text-lg font-bold"
                  style={{ color: "var(--color-primary)" }}
                >
                  {formatPrice(totalAmount)}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/checkout"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl py-3.5 px-6 text-sm font-semibold text-white transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                Finalizar Compra
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/produtos"
                className="inline-flex w-full items-center justify-center rounded-xl border border-[color-mix(in_oklab,var(--foreground)_15%,transparent)] py-3 text-sm font-medium text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
              >
                Continuar comprando
              </Link>
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
