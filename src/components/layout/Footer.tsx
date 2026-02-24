"use client";

import Link from "next/link";
import Image from "next/image";
import { useGlobalContext } from "@/store/context";
import { StoreConfigApiResponse } from "@/models/types";
import { LocalStorageKeys } from "@/models/enums";
import { useEffect, useState } from "react";

export default function Footer() {
  const { storeConfig }: { storeConfig: StoreConfigApiResponse } = useGlobalContext();
  const year = new Date().getFullYear();

  const [quickLinks, setQuickLinks] = useState<{ label: string, href: string }[]>([]);

  useEffect(() => {
    const loggedUser: boolean = !!localStorage.getItem(LocalStorageKeys.ACCESS_TOKEN) || !!localStorage.getItem(LocalStorageKeys.REFRESH_TOKEN);

    setQuickLinks([
      { label: "Produtos", href: "/produtos" },
      ...(loggedUser ? [
        { label: "Minha conta", href: "/conta" },
        { label: "Carrinho", href: "/carrinho" },
        { label: "Meus Pedidos", href: "/pedidos" }
      ] : [
        { label: "Entrar", href: "/login" },
        { label: "Criar conta", href: "/criar-conta" },
        { label: "Recuperar senha", href: "/recuperar-senha" },
      ]),
    ]);
  }, []);

  return (
    <footer
      className="border-t px-6 py-12"
      style={{
        backgroundColor: "color-mix(in oklab, var(--foreground) 12%, black)",
        borderColor: "color-mix(in oklab, var(--foreground) 18%, transparent)",
      }}
    >
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-3"> 
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded text-white focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2 focus:ring-offset-[color-mix(in_oklab,var(--foreground)_12%,black)]"
          >
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg text-sm font-bold text-white"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              {storeConfig.logoUrl ? (
                <Image src={storeConfig.logoUrl} alt={storeConfig.storeName ?? "Logo"} width={36} height={36} />
              ) : (
                storeConfig.storeName?.slice(0, 1).toUpperCase()
              )}
            </span>
            <span className="text-lg font-semibold">{storeConfig.storeName}</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[color-mix(in_oklab,white_70%,transparent_30%)]">
            {storeConfig.description}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Links rápidos
          </h3>
          <ul className="mt-4 flex flex-col gap-2">
            {quickLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="rounded text-sm text-[color-mix(in_oklab,white_75%,transparent_25%)] transition hover:text-white focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2 focus:ring-offset-[color-mix(in_oklab,var(--foreground)_12%,black)]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-1">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Atendimento
          </h3>
          <dl className="mt-4 space-y-2 text-sm text-[color-mix(in_oklab,white_75%,transparent_25%)]">
            <div>
              <dt className="sr-only">E-mail</dt>
              <dd>
                <a
                  href={`mailto:${storeConfig.contactEmail}`}
                  className="rounded transition hover:text-white focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2 focus:ring-offset-[color-mix(in_oklab,var(--foreground)_12%,black)]"
                >
                  {storeConfig.contactEmail}
                </a>
              </dd>
            </div>
            <div>
              <dt className="sr-only">Telefone</dt>
              <dd>
                <a
                  href={`tel:${storeConfig.contactPhone}`}
                  className="rounded transition hover:text-white focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2 focus:ring-offset-[color-mix(in_oklab,var(--foreground)_12%,black)]"
                >
                  {storeConfig.contactPhone}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div
        className="mx-auto mt-10 max-w-6xl border-t pt-6 text-center text-sm"
        style={{
          borderColor: "color-mix(in oklab, white 15%, transparent)",
          color: "color-mix(in oklab, white 50%, transparent)",
        }}
      >
        <p>© {year} {storeConfig.storeName}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
