"use client";

import { FormEvent, useState } from "react";
import { AddressPayload, AddressResponse } from "@/models/types";
import { formatAddress } from "@/utils";
import ErrorMessage from "../ui/error";
import { createAddress, deleteAddress, updateAddress } from "@/services";

type Props = {
  addresses: AddressResponse[];
  isLoading: boolean;
  setError: (error: string) => void;
  setSuccess: (success: string) => void;
  fetchAddresses: () => void;
};

export default function AccountAddresses({ addresses, isLoading, setError, setSuccess, fetchAddresses }: Props) {
  const [createAddressData, setCreateAddressData] = useState<AddressPayload>({
    street: "",
    number: "",
    neighborhood: "",
    complement: "",
    city: "",
    state: "",
    zipCode: "",
  });

  const [updateAddressData, setUpdateAddressData] = useState<AddressPayload>({
    id: "",
    street: "",
    number: "",
    neighborhood: "",
    complement: "",
    city: "",
    state: "",
    zipCode: "",
  });

  const [updateAddressError, setUpdateAddressError] = useState<string | null>(null);
  const [updateAddressLoading, setUpdateAddressLoading] = useState(false);

  const [createAddressLoading, setCreateAddressLoading] = useState(false);
  const [createAddressError, setCreateAddressError] = useState<string | null>(null);

  const [showCreateAddressModal, setShowCreateAddressModal] = useState(false);
  const [showUpdateAddressModal, setShowUpdateAddressModal] = useState(false);

  const [deleteAddressId, setDeleteAddressId] = useState<string>();
  const [deleteAddressLoading, setDeleteAddressLoading] = useState(false);
  const [deleteAddressError, setDeleteAddressError] = useState<string | null>(null);

  function closeCreateAddressModal() {
    setShowCreateAddressModal(false);
    setCreateAddressData({
      street: "",
      number: "",
      neighborhood: "",
      complement: "",
      city: "",
      state: "",
      zipCode: "",
    });
    setCreateAddressError(null);
    setCreateAddressLoading(false);
  }

  function closeUpdateAddressModal() {
    setShowUpdateAddressModal(false);
    setUpdateAddressData({
      street: "",
      number: "",
      neighborhood: "",
      complement: "",
      city: "",
      state: "",
      zipCode: "",
    });
    setUpdateAddressError(null);
    setUpdateAddressLoading(false);
  }

  async function handleDelete(id: string) {
    setDeleteAddressLoading(true);

    try {
      await deleteAddress(id);
    } catch (error) {
      setDeleteAddressError((error as Error).message);
    } finally {
      setDeleteAddressLoading(false);
      setDeleteAddressId('');
      fetchAddresses();
    }
  }

  async function createAddressSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setCreateAddressLoading(true);
    setCreateAddressError(null);

    try {
      await createAddress(createAddressData);
      setShowCreateAddressModal(false);

    } catch (error) {
      setCreateAddressError((error as Error).message);
    } finally {
      setCreateAddressLoading(false);
      fetchAddresses();
    }
  }

  async function updateAddressSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setUpdateAddressLoading(true);
    setUpdateAddressError(null);

    try {
      await updateAddress(updateAddressData.id!, updateAddressData);
      setShowUpdateAddressModal(false);

    } catch (error) {
      setUpdateAddressError((error as Error).message);
    } finally {
      setUpdateAddressLoading(false);
      fetchAddresses();
    }
  }

  const inputClass =
  "w-full rounded-xl border border-[color-mix(in_oklab,var(--foreground)_12%,transparent_88%)] bg-white px-4 py-3 text-(--foreground) placeholder-[color-mix(in_oklab,var(--foreground)_45%,transparent_55%)] outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_25%,transparent_75%)]";
  const labelClass = "mb-1.5 block text-sm font-medium text-(--foreground)";
  const cardClass =
    "rounded-2xl border border-[color-mix(in_oklab,var(--color-primary)_20%,transparent_80%)] p-6 shadow-sm sm:p-8";
  const cardStyle = {
    backgroundColor: "color-mix(in oklab, white 98%, var(--color-secondary))",
  };

  return (
    <section className={cardClass} style={cardStyle}>
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold text-(--foreground)">
          Endereços
        </h2>
        <button
          type="button"
          onClick={() => setShowCreateAddressModal(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl py-2.5 px-4 text-sm font-semibold text-white transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
          style={{ backgroundColor: "var(--color-primary)" }}
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Adicionar endereço
        </button>
      </div>

      {addresses.length === 0 ? (
        <p className="rounded-xl bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] px-4 py-8 text-center text-sm text-[color-mix(in_oklab,var(--foreground)_55%,transparent_45%)]">
          Nenhum endereço cadastrado. Clique em &quot;Adicionar endereço&quot; para começar.
        </p>
      ) : (
        <ul className="space-y-4">
          {addresses.map((address) => (
            <li
              key={address.id}
              className="flex flex-col gap-3 rounded-xl border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white p-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm text-(--foreground)">
                  {formatAddress(address)}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowUpdateAddressModal(true);
                    setUpdateAddressData(address);
                  }}
                  className="rounded-lg border border-[color-mix(in_oklab,var(--foreground)_15%,transparent)] px-3 py-2 text-sm font-medium text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteAddressId(address.id)}
                  className="rounded-lg border border-[#fecaca] px-3 py-2 text-sm font-medium text-[#dc2626] transition hover:bg-[#fef2f2] focus:outline-none focus:ring-2 focus:ring-[#dc2626] focus:ring-offset-2"
                >
                  Excluir
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {showCreateAddressModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          aria-modal
          role="dialog"
          aria-labelledby="endereco-modal-title"
          onClick={closeCreateAddressModal}
        >
          <div
            className="my-8 w-full max-w-lg rounded-2xl border border-[color-mix(in_oklab,var(--color-primary)_20%,transparent_80%)] bg-white p-6 shadow-xl sm:p-8"
            style={cardStyle}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="endereco-modal-title" className="mb-5 text-lg font-semibold text-(--foreground)">
             Novo endereço
            </h3>
            <form onSubmit={createAddressSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="end-cep" className={labelClass}>CEP</label>
                  <input
                    id="end-cep"
                    type="text"
                    value={createAddressData.zipCode}
                    onChange={(e) => setCreateAddressData((f) => ({ ...f, zipCode: e.target.value }))}
                    placeholder="00000-000"
                    className={inputClass}
                    inputMode="numeric"
                  />
                </div>
                <div>
                  <label htmlFor="end-uf" className={labelClass}>UF</label>
                  <input
                    id="end-uf"
                    type="text"
                    value={createAddressData.state}
                    onChange={(e) => setCreateAddressData((f) => ({ ...f, state: e.target.value.toUpperCase().slice(0, 2) }))}
                    placeholder="SP"
                    className={inputClass}
                    maxLength={2}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="end-logradouro" className={labelClass}>Logradouro</label>
                <input
                  id="end-logradouro"
                  type="text"
                  value={createAddressData.street}
                  onChange={(e) => setCreateAddressData((f) => ({ ...f, street: e.target.value }))}
                  placeholder="Rua, avenida..."
                  className={inputClass}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="end-numero" className={labelClass}>Número</label>
                  <input
                    id="end-numero"
                    type="text"
                    value={createAddressData.number}
                    onChange={(e) => setCreateAddressData((f) => ({ ...f, number: e.target.value }))}
                    placeholder="123"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="end-complemento" className={labelClass}>
                    Complemento <span className="text-[color-mix(in_oklab,var(--foreground)_50%,transparent)]">(opcional)</span>
                  </label>
                  <input
                    id="end-complemento"
                    type="text"
                    value={createAddressData.complement}
                    onChange={(e) => setCreateAddressData((f) => ({ ...f, complement: e.target.value }))}
                    placeholder="Apto, bloco..."
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="end-bairro" className={labelClass}>Bairro</label>
                  <input
                    id="end-bairro"
                    type="text"
                    value={createAddressData.neighborhood}
                    onChange={(e) => setCreateAddressData((f) => ({ ...f, neighborhood: e.target.value }))}
                    placeholder="Bairro"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="end-cidade" className={labelClass}>Cidade</label>
                  <input
                    id="end-cidade"
                    type="text"
                    value={createAddressData.city}
                    onChange={(e) => setCreateAddressData((f) => ({ ...f, city: e.target.value }))}
                    placeholder="Cidade"
                    className={inputClass}
                  />
                </div>
              </div>

              {createAddressError && (
                <ErrorMessage>{createAddressError}</ErrorMessage>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeCreateAddressModal}
                  className="flex-1 rounded-xl border border-[color-mix(in_oklab,var(--foreground)_15%,transparent)] py-2.5 text-sm font-medium text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl py-2.5 text-sm font-semibold text-white transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  Adicionar endereço
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showUpdateAddressModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          aria-modal
          role="dialog"
          aria-labelledby="endereco-modal-title"
          onClick={closeUpdateAddressModal}
        >
          <div
            className="my-8 w-full max-w-lg rounded-2xl border border-[color-mix(in_oklab,var(--color-primary)_20%,transparent_80%)] bg-white p-6 shadow-xl sm:p-8"
            style={cardStyle}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="endereco-modal-title" className="mb-5 text-lg font-semibold text-(--foreground)">
             Editar endereço
            </h3>
            <form onSubmit={updateAddressSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="end-cep" className={labelClass}>CEP</label>
                  <input
                    id="end-cep"
                    type="text"
                    value={updateAddressData.zipCode}
                    onChange={(e) => setUpdateAddressData((f) => ({ ...f, zipCode: e.target.value }))}
                    placeholder="00000-000"
                    className={inputClass}
                    inputMode="numeric"
                  />
                </div>
                <div>
                  <label htmlFor="end-uf" className={labelClass}>UF</label>
                  <input
                    id="end-uf"
                    type="text"
                    value={updateAddressData.state}
                    onChange={(e) => setUpdateAddressData((f) => ({ ...f, state: e.target.value.toUpperCase().slice(0, 2) }))}
                    placeholder="SP"
                    className={inputClass}
                    maxLength={2}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="end-logradouro" className={labelClass}>Logradouro</label>
                <input
                  id="end-logradouro"
                  type="text"
                  value={updateAddressData.street}
                  onChange={(e) => setUpdateAddressData((f) => ({ ...f, street: e.target.value }))}
                  placeholder="Rua, avenida..."
                  className={inputClass}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="end-numero" className={labelClass}>Número</label>
                  <input
                    id="end-numero"
                    type="text"
                    value={updateAddressData.number}
                    onChange={(e) => setUpdateAddressData((f) => ({ ...f, number: e.target.value }))}
                    placeholder="123"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="end-complemento" className={labelClass}>
                    Complemento <span className="text-[color-mix(in_oklab,var(--foreground)_50%,transparent)]">(opcional)</span>
                  </label>
                  <input
                    id="end-complemento"
                    type="text"
                    value={updateAddressData.complement}
                    onChange={(e) => setUpdateAddressData((f) => ({ ...f, complement: e.target.value }))}
                    placeholder="Apto, bloco..."
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="end-bairro" className={labelClass}>Bairro</label>
                  <input
                    id="end-bairro"
                    type="text"
                    value={updateAddressData.neighborhood}
                    onChange={(e) => setUpdateAddressData((f) => ({ ...f, neighborhood: e.target.value }))}
                    placeholder="Bairro"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="end-cidade" className={labelClass}>Cidade</label>
                  <input
                    id="end-cidade"
                    type="text"
                    value={updateAddressData.city}
                    onChange={(e) => setUpdateAddressData((f) => ({ ...f, city: e.target.value }))}
                    placeholder="Cidade"
                    className={inputClass}
                  />
                </div>
              </div>

              {createAddressError && (
                <ErrorMessage>{createAddressError}</ErrorMessage>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeCreateAddressModal}
                  className="flex-1 rounded-xl border border-[color-mix(in_oklab,var(--foreground)_15%,transparent)] py-2.5 text-sm font-medium text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl py-2.5 text-sm font-semibold text-white transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  Editar endereço
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteAddressId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          aria-modal
          role="dialog"
          aria-labelledby="delete-modal-title"
          onClick={() => setDeleteAddressId('')}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#fecaca] bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="delete-modal-title" className="text-lg font-semibold text-[#991b1b]">
              Excluir endereço?
            </h3>
            <p className="mt-2 text-sm text-[color-mix(in_oklab,var(--foreground)_70%,transparent_30%)]">
              Este endereço será removido. Esta ação não pode ser desfeita.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setDeleteAddressId('')}
                className="flex-1 rounded-xl border border-[color-mix(in_oklab,var(--foreground)_15%,transparent)] py-2.5 text-sm font-medium text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
              >
                Não, voltar
              </button>
              <button
                type="button"
                onClick={() => deleteAddressId && handleDelete(deleteAddressId)}
                className="flex-1 rounded-xl bg-[#dc2626] py-2.5 text-sm font-semibold text-white transition hover:bg-[#b91c1c] focus:outline-none focus:ring-2 focus:ring-[#dc2626] focus:ring-offset-2"
              >
                Sim, excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
