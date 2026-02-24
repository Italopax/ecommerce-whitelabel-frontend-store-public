"use client";

import Link from "next/link";
import CartIconBadge from "@/components/cart/CartIconBadge";
import { useGlobalContext } from "@/store/context";
import { StoreConfigApiResponse } from "@/models/types";
import { useEffect, useState } from "react";
import { LocalStorageKeys, PublicRoutes } from "@/models/enums";
import Button from "../ui/button";
import { useRouter } from "next/navigation";

type HeaderProps = {
  searchQuery?: string;
};

export default function Header({ searchQuery = "" }: HeaderProps) {
  const { storeConfig }: { storeConfig: StoreConfigApiResponse } = useGlobalContext();
  const router = useRouter();

  const [navLinks, setNavLinks] = useState<{ label: string, href: string }[]>([]);
  const [loggedUserState, setLoggedUserState] = useState(false);

  useEffect(() => {
    const loggedUser: boolean = !!localStorage.getItem(LocalStorageKeys.ACCESS_TOKEN) || !!localStorage.getItem(LocalStorageKeys.REFRESH_TOKEN);
    setLoggedUserState(loggedUser);

    setNavLinks([
      { label: "Produtos", href: "/produtos" },
      ...(loggedUser ? [
        { label: "Pedidos", href: "/pedidos" }
      ] : []),
    ]);
  }, []);


  function logout() {
    localStorage.removeItem(LocalStorageKeys.ACCESS_TOKEN);
    localStorage.removeItem(LocalStorageKeys.REFRESH_TOKEN);
    setLoggedUserState(false);
    router.push(PublicRoutes.LOGIN);
  }

  return (
    <header
      className="sticky top-0 z-50 border-b px-4 py-3 sm:px-6"
      style={{
        backgroundColor: "white",
        borderColor: "color-mix(in oklab, var(--foreground) 10%, transparent)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded text-(--foreground) focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
          >
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white shadow-sm"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              {storeConfig.storeName?.slice(0, 1).toUpperCase()}
            </span>
            <span className="text-xl font-semibold tracking-tight">{storeConfig.storeName}</span>
          </Link>
          <span
            className="hidden h-5 w-px sm:block"
            style={{ backgroundColor: "color-mix(in oklab, var(--foreground) 18%, transparent)" }}
            aria-hidden
          />
          <nav className="flex items-center" aria-label="Navegação principal">
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)] transition hover:bg-[color-mix(in_oklab,var(--color-primary)_8%,transparent_92%)] hover:text-(--color-primary) focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-1 items-center gap-3 lg:max-w-md">
          <form action="/produtos" method="GET" className="relative flex-1">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <svg
                className="h-5 w-5 text-[color-mix(in_oklab,var(--foreground)_40%,transparent_60%)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </span>
            <input
              type="search"
              name="q"
              defaultValue={searchQuery}
              placeholder="Buscar produtos..."
              className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white py-2.5 pl-10 pr-3 text-sm text-(--foreground) placeholder-[color-mix(in_oklab,var(--foreground)_45%,transparent_55%)] outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_25%,transparent_75%)]"
            />
          </form>

          
          <div className="flex items-center gap-2">
            {loggedUserState ? (
              <>
                <Link
                  href="/conta"
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-[color-mix(in_oklab,var(--foreground)_60%,transparent_40%)] transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] hover:text-(--foreground) focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
                  aria-label="Minha conta"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </Link>
                <CartIconBadge />

                <Button type="button" onClick={() => logout()}>
                  Sair
                </Button>
              </>
            ) : (
              <Button type="button" onClick={() => router.push(PublicRoutes.LOGIN)}>
                Entrar
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
