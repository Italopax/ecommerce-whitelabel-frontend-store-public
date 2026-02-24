"use client";

import Link from "next/link";
import Title from "@/components/ui/title";
import Description from "@/components/ui/description";
import Card from "@/components/ui/card";

export default function RecoverPasswordSuccessPage() {
  return (
    <Card>
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--color-primary)_20%,transparent_80%)]">
        <svg
          className="h-6 w-6"
          style={{ color: "var(--color-primary)" }}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <Title>Senha redefinida</Title>
      <Description>Sua senha foi alterada. Use a nova senha para entrar.</Description>
      <Link
        href="/login"
        className="block w-full rounded-xl py-3.5 text-center text-sm font-semibold text-white transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
        style={{ backgroundColor: "var(--color-primary)" }}
      >
        Ir para o login
      </Link>
    </Card>
  );
}
