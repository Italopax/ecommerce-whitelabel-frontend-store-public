"use client";

import { listCartItems } from "@/services";
import { useGlobalContext } from "@/store/context";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartIconBadge() {
  const [cartItemsQuantity, setCartItemsQuantity] = useState(0);
  const { cartData, getCartData, setGetCartData } = useGlobalContext();

  useEffect(() => {
    async function fetchCartData() {
      const cartDataResponse = await listCartItems();

      const productsQuantity = cartDataResponse.cartItems?.reduce((total, cartItem) => {
        return total + cartItem.quantity;
      }, 0);
  
      setCartItemsQuantity(productsQuantity ?? 0);
      setGetCartData(false);
    }

    fetchCartData();
  }, [cartData, getCartData, setGetCartData]);


  return (
    <Link
      href="/carrinho"
      className="relative flex h-10 w-10 items-center justify-center rounded-lg text-[color-mix(in_oklab,var(--foreground)_60%,transparent_40%)] transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] hover:text-(--foreground) focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
      aria-label="Carrinho"
    >
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
        />
      </svg>
      {cartItemsQuantity > 0 && (
        <span
          className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white"
          style={{ backgroundColor: "var(--color-primary)" }}
        >
          {cartItemsQuantity > 99 ? "99+" : cartItemsQuantity}
        </span>
      )}
    </Link>
  );
}
