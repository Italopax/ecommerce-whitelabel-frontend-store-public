"use client";

import Link from "next/link";
import Image from "next/image";
import { OrderStatus } from "@/models/enums";
import { Order } from "@/models/types/order";
import { useEffect, useState } from "react";
import { listMyOrders } from "@/services";
import { formatPrice } from "@/utils";

function statusLabel(s: OrderStatus): string {
  switch (s) {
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

function statusBadgeClass(s: OrderStatus): string {
  const base =
    "inline-flex rounded-full px-3 py-1 text-xs font-semibold";
  switch (s) {
    case OrderStatus.PENDING:
      return `${base} bg-[color-mix(in_oklab,var(--color-primary)_15%,transparent)] text-[#2563eb]`;
    case OrderStatus.SHIPPED:
    case OrderStatus.DELIVERED:
      return `${base} bg-[color-mix(in_oklab,var(--color-primary)_15%,transparent)]`;
  }
  return base;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    async function fetchOrders() {
      const ordersList = await listMyOrders();
      setOrders(ordersList);
    };

    fetchOrders();
  }, []);

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-8 text-center text-2xl font-bold text-(--foreground) sm:text-3xl">
        Meus Pedidos
      </h1>

      {orders.length === 0 ? (
        <p className="py-12 text-center text-[color-mix(in_oklab,var(--foreground)_60%,transparent_40%)]">
          Você ainda não fez nenhum pedido.
        </p>
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => {
            const itemCount = order.orderItems?.reduce((acc, i) => acc + i.quantity, 0) ?? 0;
            return (
              <li
                key={order.id}
                className="overflow-hidden rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white shadow-sm"
              >
                <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-(--foreground)">
                          Pedido #{order.id?.split('-')[0]}
                        </span>
                        <span className="text-sm text-[color-mix(in_oklab,var(--foreground)_55%,transparent_45%)]">
                          {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {order.orderItems?.slice(0, 3).map((item) => (
                            <div
                              key={item.productId}
                              className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border-2 border-white bg-[color-mix(in_oklab,var(--foreground)_4%,transparent_96%)]"
                            >
                              {item.product?.imageUrl ? (
                                <Image
                                  src={item.product.imageUrl}
                                  alt={item.product.name}
                                  fill
                                  className="object-cover"
                                  sizes="40px"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center">
                                  <svg
                                    className="h-4 w-4 text-[color-mix(in_oklab,var(--foreground)_30%,transparent_70%)]"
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
                          ))}
                        </div>
                        <span className="text-sm text-[color-mix(in_oklab,var(--foreground)_55%,transparent_45%)]">
                          {itemCount} {itemCount === 1 ? "item" : "itens"}
                        </span>
                      </div>
                    </div>
                    <p
                      className="text-lg font-bold sm:ml-auto"
                      style={{ color: "var(--color-primary)" }}
                    >
                      {formatPrice(Number(order.totalAmount))}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 sm:shrink-0">
                    <span
                      className={statusBadgeClass(order.status)}
                      style={
                        order.status !== OrderStatus.PENDING
                          ? { color: "var(--color-primary)" }
                          : undefined
                      }
                    >
                      {statusLabel(order.status)}
                    </span>
                    <Link
                      href={`/pedidos/${order.id}`}
                      className="inline-flex items-center gap-1 rounded-xl py-2 px-4 text-sm font-medium text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
                    >
                      Detalhes
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
