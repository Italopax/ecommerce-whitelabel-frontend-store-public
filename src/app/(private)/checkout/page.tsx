"use client";

import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { CartItem } from "@/models/types/cart";
import { createAddress, listAddresses } from "@/services/address";
import { formatAddress, formatPrice } from "@/utils";
import { AddressPayload, AddressResponse, PaymentMethod } from "@/models/types";
import { useGlobalContext } from "@/store/context";
import { createPayment } from "@/services";
import { PrivateRoutes } from "@/models/enums";
import Loading from "@/components/ui/loading";

const emptyAddress: AddressPayload = {
  street: "",
  number: "",
  neighborhood: "",
  complement: "",
  city: "",
  state: "",
  zipCode: "",
};

export default function CheckoutPage() {
  const router = useRouter();
  const { cartData, storeConfig, setGetCartData } = useGlobalContext();

  const [accountAddresses, setAccountAddresses] = useState<AddressResponse[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    accountAddresses[0]?.id ?? null
  );

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("pix");

  const [showNewOpenModal, setShowNewOpenModal] = useState(false);
  const [newAddress, setNewAddress] = useState<AddressPayload>(emptyAddress);

  const [newAddressError, setNewAddressError] = useState<string | null>(null);

  const [confirmOrderError, setConfirmOrderError] = useState<string | null>(null);
  const [confirmOrderLoading, setConfirmOrderLoading] = useState(false);

  const subtotal = cartData?.cartItems?.reduce((acc, x) => acc + Number(x.product.price) * x.quantity, 0) ?? 0;
  const total = subtotal + Number(storeConfig.shippingFee);

  function openNewAddressModal() {
    setNewAddress(emptyAddress);
    setNewAddressError(null);
    setShowNewOpenModal(true);
  }

  function closeNewAddressModal() {
    setShowNewOpenModal(false);
    setNewAddress(emptyAddress);
    setNewAddressError(null);
  }

  async function handleNewAddressSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNewAddressError(null);

    try {
      await createAddress(newAddress);
      setNewAddressError(null);
    } catch (error) {
      setNewAddressError((error as Error).message);
    } finally {
      fetchAddresses();
      closeNewAddressModal();
    }
  }

  async function handleConfirmOrder() {
    setConfirmOrderLoading(true);
    setConfirmOrderError(null);

    try {
      if (!selectedAddressId) {
        throw new Error("Endereço de entrega não selecionado");
      }

      await createPayment({
        addressId: selectedAddressId,
      });

      setGetCartData(true);
      router.push(PrivateRoutes.CHECKOUT_SUCCESS);
    } catch (error) {
      setConfirmOrderError((error as Error).message);
    } finally {
      setConfirmOrderLoading(false);
    }
  }

  async function fetchAddresses() {
    const addresses = await listAddresses();
    setAccountAddresses(addresses);
    setSelectedAddressId(addresses[0]?.id ?? null);
  }

  useEffect(() => {
    fetchAddresses();
  }, []);

  const inputClass = "w-full rounded-xl border border-[color-mix(in_oklab,var(--foreground)_12%,transparent_88%)] bg-white px-4 py-3 text-(--foreground) placeholder-[color-mix(in_oklab,var(--foreground)_45%,transparent_55%)] outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_25%,transparent_75%)]";
  const labelClass = "mb-1.5 block text-sm font-medium text-(--foreground)";
  const cardStyle = {
    backgroundColor: "color-mix(in oklab, white 98%, var(--color-secondary))",
  };
  const cardClass = "rounded-2xl border border-[color-mix(in_oklab,var(--color-primary)_20%,transparent_80%)] p-6 shadow-sm";

  if (cartData?.cartItems?.length === 0) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white p-12 text-center">
        <p className="mb-6 text-[color-mix(in_oklab,var(--foreground)_60%,transparent_40%)]">
          Seu carrinho está vazio.
        </p>
        <Link
          href="/produtos"
          className="inline-flex items-center justify-center gap-2 rounded-xl py-3 px-6 text-sm font-semibold text-white transition hover:opacity-95"
          style={{ backgroundColor: "var(--color-primary)" }}
        >
          Ir às compras
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl">
      <Link
        href="/carrinho"
        // className="mx-auto max-w-6xl mb-6 inline-flex items-center gap-2 rounded text-sm font-medium text-[color-mix(in_oklab,var(--foreground)_60%,transparent_40%)] transition hover:text-(--foreground) focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2 focus:ring-offset-(--background)"
        className="mx-auto max-w-6xl mb-6 inline-flex items-center gap-2 rounded text-sm font-medium text-[color-mix(in_oklab,var(--foreground)_60%,transparent_40%)] transition hover:text-(--foreground) focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2 focus:ring-offset-(--background)"
        >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Voltar ao carrinho
      </Link>

      <h1 className="mb-8 text-2xl font-bold text-(--foreground) sm:text-3xl">
        Finalizar Compra
      </h1>

      <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
        <div className="space-y-6 lg:col-span-3">
          {/* Endereço de Entrega */}
          <section className={cardClass} style={cardStyle}>
            <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-(--foreground)">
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
              Endereço de Entrega
            </h2>

            <div className="space-y-4">
              {accountAddresses.map((address) => (
                <label
                  key={address.id}
                  className="flex cursor-pointer gap-4 rounded-xl border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white p-4 transition has-checked:border-(--color-primary) has-checked:ring-2 has-checked:ring-[color-mix(in_oklab,var(--color-primary)_25%,transparent_75%)]"
                >
                  <input
                    type="radio"
                    name="endereco"
                    value={address.id}
                    checked={selectedAddressId === address.id}
                    onChange={() => setSelectedAddressId(address.id)}
                    className="mt-1 h-4 w-4 shrink-0 accent-(--color-primary)"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-(--foreground)">
                      {formatAddress(address)}
                    </p>
                  </div>
                </label>
              ))}
            </div>

            <button
              type="button"
              onClick={openNewAddressModal}
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-dashed border-[color-mix(in_oklab,var(--foreground)_25%,transparent_75%)] py-2.5 px-4 text-sm font-medium text-(--foreground) transition hover:border-(--color-primary) hover:bg-[color-mix(in_oklab,var(--color-primary)_8%,transparent_92%)] hover:text-(--color-primary) focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Cadastrar novo endereço
            </button>
          </section>

          {/* Forma de Pagamento */}
          <section className={cardClass} style={cardStyle}>
            <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-(--foreground)">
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
              Forma de Pagamento
            </h2>

            <div className="space-y-3">
              <label className="flex cursor-pointer gap-4 rounded-xl border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white p-4 transition has-checked:border-(--color-primary) has-checked:ring-2 has-checked:ring-[color-mix(in_oklab,var(--color-primary)_25%,transparent_75%)]">
                <input
                  type="radio"
                  name="pagamento"
                  value="pix"
                  checked={paymentMethod === "pix"}
                  onChange={() => setPaymentMethod("pix")}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-(--color-primary)"
                />
                <div>
                  <p className="font-medium text-(--foreground)">PIX</p>
                  <p className="text-sm text-[color-mix(in_oklab,var(--foreground)_55%,transparent_45%)]">
                    Pagamento instantâneo
                  </p>
                </div>
              </label>
              <label className="flex cursor-pointer gap-4 rounded-xl border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white p-4 transition has-checked:border-(--color-primary) has-checked:ring-2 has-checked:ring-[color-mix(in_oklab,var(--color-primary)_25%,transparent_75%)]">
                <input
                  type="radio"
                  name="pagamento"
                  value="cartao"
                  checked={paymentMethod === "cartao"}
                  onChange={() => setPaymentMethod("cartao")}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-(--color-primary)"
                />
                <div>
                  <p className="font-medium text-(--foreground)">Cartão de Crédito</p>
                  <p className="text-sm text-[color-mix(in_oklab,var(--foreground)_55%,transparent_45%)]">
                    Até 12x sem juros
                  </p>
                </div>
              </label>
            </div>
          </section>
        </div>

        {/* Resumo do Pedido */}
        <div className="lg:col-span-2">
          <div
            className="sticky top-24 rounded-2xl border border-[color-mix(in_oklab,var(--color-primary)_20%,transparent_80%)] p-6"
            style={cardStyle}
          >
            <h2 className="mb-5 text-lg font-semibold text-(--foreground)">
              Resumo do Pedido
            </h2>

            <ul className="mb-6 space-y-4">
              {cartData?.cartItems?.map((item: CartItem) => (
                <li
                  key={item.productId}
                  className="flex gap-4 rounded-xl border border-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)] bg-white p-3"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[color-mix(in_oklab,var(--foreground)_4%,transparent_96%)]">
                    {item.product.imageUrl ? (
                      <Image
                        src={item.product.imageUrl}
                        alt={item.product.name}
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
                    <p className="truncate text-sm font-medium text-(--foreground)">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[color-mix(in_oklab,var(--foreground)_55%,transparent_45%)]">
                      Qtd: {item.quantity}
                    </p>
                  </div>
                  <p
                    className="shrink-0 text-sm font-bold"
                    style={{ color: "var(--color-primary)" }}
                  >
                    {formatPrice(Number(item.product.price) * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                  Subtotal
                </dt>
                <dd className="font-medium text-(--foreground)">
                  {formatPrice(subtotal)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                  Frete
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
                  {formatPrice(total)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              disabled={!selectedAddressId || confirmOrderLoading}
              onClick={handleConfirmOrder}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 px-6 text-sm font-semibold text-white transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              {confirmOrderLoading ? <Loading /> : "Confirmar Pedido"}
            </button>
          </div>

          {confirmOrderError && (
            <p className="rounded-lg bg-[color-mix(in_oklab,#ef4444_12%,transparent_88%)] px-4 py-2.5 text-sm text-[#b91c1c]">
              {confirmOrderError}
            </p>
          )}
        </div>
      </div>

      {/* Modal Cadastrar novo endereço */}
      {showNewOpenModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          aria-modal
          role="dialog"
          aria-labelledby="novo-endereco-title"
          onClick={closeNewAddressModal}
        >
          <div
            className="my-8 w-full max-w-lg rounded-2xl border border-[color-mix(in_oklab,var(--color-primary)_20%,transparent_80%)] bg-white p-6 shadow-xl sm:p-8"
            style={cardStyle}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="novo-endereco-title" className="mb-5 text-lg font-semibold text-(--foreground)">
              Novo endereço de entrega
            </h3>
            <form onSubmit={handleNewAddressSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="novo-cep" className={labelClass}>
                    CEP
                  </label>
                  <input
                    id="novo-cep"
                    type="text"
                    value={newAddress.zipCode}
                    onChange={(e) => setNewAddress((f) => ({ ...f, zipCode: e.target.value }))}
                    placeholder="00000-000"
                    className={inputClass}
                    inputMode="numeric"
                  />
                </div>
                <div>
                  <label htmlFor="novo-uf" className={labelClass}>
                    UF
                  </label>
                  <input
                    id="novo-uf"
                    type="text"
                    value={newAddress.state}
                    onChange={(e) =>
                      setNewAddress((f) => ({ ...f, state: e.target.value.toUpperCase().slice(0, 2) }))
                    }
                    placeholder="SP"
                    className={inputClass}
                    maxLength={2}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="novo-logradouro" className={labelClass}>
                  Rua
                </label>
                <input
                  id="novo-logradouro"
                  type="text"
                  value={newAddress.street}
                  onChange={(e) => setNewAddress((f) => ({ ...f, street: e.target.value }))}
                  placeholder="Nome da rua"
                  className={inputClass}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="novo-numero" className={labelClass}>
                    Número
                  </label>
                  <input
                    id="novo-numero"
                    type="text"
                    value={newAddress.number}
                    onChange={(e) => setNewAddress((f) => ({ ...f, number: e.target.value }))}
                    placeholder="123"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="novo-complemento" className={labelClass}>
                    Complemento{" "}
                    <span className="text-[color-mix(in_oklab,var(--foreground)_50%,transparent)]">
                      (opcional)
                    </span>
                  </label>
                  <input
                    id="novo-complemento"
                    type="text"
                    value={newAddress.complement}
                    onChange={(e) => setNewAddress((f) => ({ ...f, complement: e.target.value }))}
                    placeholder="Apartamento, bloco, etc."
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="novo-bairro" className={labelClass}>
                    Bairro
                  </label>
                  <input
                    id="novo-bairro"
                    type="text"
                    value={newAddress.neighborhood}
                    onChange={(e) => setNewAddress((f) => ({ ...f, neighborhood: e.target.value }))}
                    placeholder="Bairro"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="novo-cidade" className={labelClass}>
                    Cidade
                  </label>
                  <input
                    id="novo-cidade"
                    type="text"
                    value={newAddress.city}
                    onChange={(e) => setNewAddress((f) => ({ ...f, city: e.target.value }))}
                    placeholder="Cidade"
                    className={inputClass}
                  />
                </div>
              </div>
              {newAddressError && (
                <p className="rounded-lg bg-[color-mix(in_oklab,#ef4444_12%,transparent_88%)] px-4 py-2.5 text-sm text-[#b91c1c]">
                  {newAddressError}
                </p>
              )}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeNewAddressModal}
                  className="flex-1 rounded-xl border border-[color-mix(in_oklab,var(--foreground)_15%,transparent)] py-2.5 text-sm font-medium text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl py-2.5 text-sm font-semibold text-white transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  Adicionar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
