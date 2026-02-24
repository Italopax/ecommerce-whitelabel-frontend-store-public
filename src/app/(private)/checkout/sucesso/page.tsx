"use client";

import Link from "next/link";

export default function CheckoutSucessoPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center text-center">
      <span
        className="mb-6 flex h-20 w-20 shrink-0 items-center justify-center rounded-full"
        style={{
          backgroundColor: "color-mix(in oklab, var(--color-primary) 18%, white)",
        }}
        aria-hidden
      >
        <svg
          className="h-10 w-10 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </span>
      <h1 className="mb-3 text-2xl font-bold text-(--foreground) sm:text-3xl">
        Pedido Realizado!
      </h1>
      <p className="mb-10 text-[color-mix(in_oklab,var(--foreground)_60%,transparent_40%)] leading-relaxed">
        Seu pedido foi confirmado com sucesso. Você receberá um e-mail com os detalhes.
      </p>
      <div className="flex w-full flex-col gap-3 sm:max-w-xs">
        <Link
          href="/pedidos"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl py-3.5 px-6 text-sm font-semibold text-white transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
          style={{ backgroundColor: "var(--color-primary)" }}
        >
          Ver Meus Pedidos
        </Link>
        <Link
          href="/produtos"
          className="inline-flex w-full items-center justify-center rounded-xl border border-[color-mix(in_oklab,var(--foreground)_15%,transparent)] py-3 text-sm font-medium text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
        >
          Voltar para a Loja
        </Link>
      </div>
    </div>
  );
}
