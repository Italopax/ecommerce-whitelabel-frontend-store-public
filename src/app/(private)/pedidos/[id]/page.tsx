"use client";

import Link from "next/link";
import Image from "next/image";
import { OrderStatus } from "@/models/enums";
import { useParams } from "next/navigation";
import { getOrderById } from "@/services";
import { useEffect, useState } from "react";
import { Order, OrderItem } from "@/models/types/order";
import { formatPrice } from "@/utils";
import { useGlobalContext } from "@/store/context";

function statusLabel(status: OrderStatus): string {
  switch (status) {
    case OrderStatus.PENDING:
      return "Confirmado";
    case OrderStatus.SHIPPED:
      return "Enviado";
    case OrderStatus.DELIVERED:
      return "Entregue";
    default:
      return "Pendente";
  }
}

export default function OrderDetailsPage() {
  const { storeConfig } = useGlobalContext();

  const params = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order>({
    id: "",
    createdAt: "",
    userId: "",
    status: OrderStatus.PENDING,
    shippingCost: "",
    deliveryAddress: {},
    totalAmount: "",
  });

  useEffect(() => {
    async function fetchOrder() {
      const order = await getOrderById(params.id);
      setOrder(order);
    }
    fetchOrder();
  }, [params.id]);

  const cardStyle = {
    backgroundColor: "color-mix(in oklab, white 98%, var(--color-secondary))",
  };
  const cardClass =
    "rounded-2xl border border-[color-mix(in_oklab,var(--color-primary)_20%,transparent_80%)] p-6 shadow-sm";

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/pedidos"
        className="mb-6 inline-flex items-center gap-2 rounded text-sm font-medium text-[color-mix(in_oklab,var(--foreground)_60%,transparent_40%)] transition hover:text-(--foreground) focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2 focus:ring-offset-(--background)"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Voltar aos pedidos
      </Link>

      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div>
          <h1 className="text-2xl font-bold text-(--foreground) sm:text-3xl">
            Pedido #{order.id}
          </h1>
          <p className="mt-1 text-sm text-[color-mix(in_oklab,var(--foreground)_55%,transparent_45%)]">
            Realizado em {new Date(order.createdAt).toLocaleDateString('pt-BR')}
          </p>
        </div>
        <span
          className="inline-flex w-fit rounded-full px-3 py-1.5 text-sm font-semibold"
          style={{
            backgroundColor: "color-mix(in oklab, var(--color-primary) 15%, transparent)",
            color: "var(--color-primary)",
          }}
        >
          {statusLabel(order.status)}
        </span>
      </div>

      <div className="space-y-6">
        {/* Status do Pedido */}
        <section className={cardClass} style={cardStyle}>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-(--foreground)">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
              style={{ backgroundColor: "color-mix(in oklab, var(--color-primary) 15%, transparent)" }}
            >
              <svg
                className="h-5 w-5"
                style={{ color: "var(--color-primary)" }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 17h8m0 0h2a2 2 0 002-2V9a2 2 0 00-2-2h-2.5M8 17H6a2 2 0 01-2-2V9a2 2 0 012-2h2.5M8 17v-5h8m-8 0V9m8 0h2.5"
                />
              </svg>
            </span>
            Status do Pedido
          </h2>
          <p className="flex items-center gap-2 text-sm text-(--foreground)">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: "var(--color-primary)" }}
              aria-hidden
            />
            {statusLabel(order.status)}
          </p>
        </section>

        {/* Itens do Pedido */}
        <section className={cardClass} style={cardStyle}>
          <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-(--foreground)">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
              style={{ backgroundColor: "color-mix(in oklab, var(--color-primary) 15%, transparent)" }}
            >
              <svg
                className="h-5 w-5"
                style={{ color: "var(--color-primary)" }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 7l-8 4-8-4m0 0L4 7m8 4v13M4 7v13l8 4 8-4V11m0 0l8-4m-8 4l-8-4"
                />
              </svg>
            </span>
            Itens do Pedido
          </h2>
          <ul className="mb-6 space-y-4">
            {order.orderItems?.map((item: OrderItem) => (
              <li
                key={item.productId}
                className="flex gap-4 rounded-xl border border-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)] bg-white p-3"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[color-mix(in_oklab,var(--foreground)_4%,transparent_96%)]">
                  {item.product?.imageUrl ? (
                    <Image
                      src={item.product.imageUrl}
                      alt={item.product?.name ?? ""}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <svg
                        className="h-6 w-6 text-[color-mix(in_oklab,var(--foreground)_25%,transparent_75%)]"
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
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-(--foreground)">{item.product?.name ?? ""}</p>
                  <p className="text-sm text-[color-mix(in_oklab,var(--foreground)_55%,transparent_45%)]">
                    Quantidade: {item.quantity}
                  </p>
                </div>
                <p
                  className="shrink-0 font-bold"
                  style={{ color: "var(--color-primary)" }}
                >
                  {formatPrice(item.unitPrice * item.quantity)}
                </p>
              </li>
            ))}
          </ul>
          <dl className="space-y-2 border-t border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                Subtotal
              </dt>
              <dd className="font-medium text-(--foreground)">
                {formatPrice(Number(order.totalAmount) - Number(storeConfig.shippingFee ?? 0))}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                Frete
              </dt>
              <dd className="font-medium text-(--foreground)">
                {formatPrice(Number(storeConfig.shippingFee ?? 0))}
              </dd>
            </div>
            <div className="flex justify-between pt-2">
              <dt className="font-semibold text-(--foreground)">Total</dt>
              <dd
                className="text-lg font-bold"
                style={{ color: "var(--color-primary)" }}
              >
                {formatPrice(Number(order.totalAmount))}
              </dd>
            </div>
          </dl>
        </section>

        {/* Endereço de Entrega */}
        <section className={cardClass} style={cardStyle}>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-(--foreground)">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
              style={{ backgroundColor: "color-mix(in oklab, var(--color-primary) 15%, transparent)" }}
            >
              <svg
                className="h-5 w-5"
                style={{ color: "var(--color-primary)" }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </span>
            Endereço de Entrega
          </h2>
          <p className="text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)] leading-relaxed">
            {order.deliveryAddress?.street} {order.deliveryAddress?.number} - {order.deliveryAddress?.neighborhood} - {order.deliveryAddress?.city} - {order.deliveryAddress?.state} - {order.deliveryAddress?.zipCode}
          </p>
        </section>

        {/* Forma de Pagamento (opcional, like 3rd image) */}
        <section className={cardClass} style={cardStyle}>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-(--foreground)">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
              style={{ backgroundColor: "color-mix(in oklab, var(--color-primary) 15%, transparent)" }}
            >
              <svg
                className="h-5 w-5"
                style={{ color: "var(--color-primary)" }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            </span>
            Forma de Pagamento
          </h2>
          <p className="text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
            PIX
          </p>
        </section>
      </div>
    </div>
  );
}
