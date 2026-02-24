import { formatPrice } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import type { CartItem } from "@/models/types/cart";
import { changeCartItemQuantity, removeCartItem } from "@/services";

type CartItemRowProps = {
  item: CartItem;
  setError: (error: string) => void;
  getCartData: () => void;
};

export default function CartItemRow({ item, setError, getCartData }: CartItemRowProps) {
  const { product, quantity } = item;
  const subtotal = Number(product?.price) * quantity;

  async function removeItem(cartItemId: string) {
    try {
      await removeCartItem({ cartItemId });
      setError('');
    } catch (error) {
      setError((error as Error).message);
    } finally {
      getCartData();
    }
  }

  async function updateQuantity(cartItemId: string, quantity: number) {
    try {
      await changeCartItemQuantity({ cartItemId, quantity });
      setError('');
    } catch (error) {
      setError((error as Error).message);
    } finally {
      getCartData();
    }
  }

  function handleDecrement() {
    if (quantity <= 1) removeItem(item.id);
    else updateQuantity(item.id, quantity - 1);
  }

  function handleIncrement() {
    updateQuantity(item.id, quantity + 1);
  }

  return (
    <li className="flex flex-col gap-4 rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
      <Link
        href={`/produtos/${product.id}`}
        className="relative aspect-square w-full shrink-0 overflow-hidden rounded-xl bg-[color-mix(in_oklab,var(--foreground)_4%,transparent_96%)] sm:w-28"
      >
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover"
            sizes="112px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <svg
              className="h-8 w-8 text-[color-mix(in_oklab,var(--foreground)_25%,transparent_75%)]"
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
      </Link>

      <div className="min-w-0 flex-2 px-1 sm:min-w-[200px] sm:px-2">
        <Link
          href={`/produtos/${product.id}`}
          className="block font-semibold leading-snug text-(--foreground) transition hover:opacity-80 sm:text-base"
        >
          {product.name}
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:gap-6">
        <div className="flex items-center overflow-hidden rounded-xl border border-[color-mix(in_oklab,var(--foreground)_12%,transparent_88%)] bg-white">
          <button
            type="button"
            onClick={handleDecrement}
            aria-label="Diminuir quantidade"
            className="flex h-10 w-10 shrink-0 items-center justify-center text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-inset"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
          <span className="flex h-10 w-12 items-center justify-center border-x border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] text-sm font-medium text-(--foreground)">
            {quantity}
          </span>
          <button
            type="button"
            onClick={handleIncrement}
            aria-label="Aumentar quantidade"
            className="flex h-10 w-10 shrink-0 items-center justify-center text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-inset"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>

        <p
          className="text-lg font-bold"
          style={{ color: "var(--color-primary)" }}
        >
          {formatPrice(subtotal)}
        </p>

        <button
          type="button"
          onClick={() => removeItem(item.id)}
          aria-label="Remover do carrinho"
          className="rounded-lg p-2 text-[color-mix(in_oklab,var(--foreground)_50%,transparent_50%)] transition hover:bg-[#fef2f2] hover:text-[#dc2626] focus:outline-none focus:ring-2 focus:ring-[#dc2626] focus:ring-offset-2"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </li>
  );
}