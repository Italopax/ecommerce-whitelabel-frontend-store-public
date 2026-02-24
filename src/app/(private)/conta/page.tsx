"use client";

import { FormEvent, useEffect, useState } from "react";
import AccountAddresses from "@/components/account/AccountAddresses";
import { AddressResponse, User } from "@/models/types";
import { changePassword, deleteUser, getMe, listAddresses, updateUser } from "@/services";
import Card from "@/components/ui/card";
import Title from "@/components/ui/title";
import Description from "@/components/ui/description";
import Label from "@/components/ui/label";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";
import Form from "@/components/ui/form";
import ErrorMessage from "@/components/ui/error";
import SuccessMessage from "@/components/ui/successMessage";
import { useRouter } from "next/navigation";
import { LocalStorageKeys } from "@/models/enums";

export default function AccountPage() {
  const router = useRouter();

  const [user, setUser] = useState<User>({
    name: "",
    document: "",
    phone: "",
    email: "",
  });

  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordConfirm, setNewPasswordConfirm] = useState("");

  const [editAccountError, setEditAccountError] = useState<string | null>(null);
  const [editAccountSuccess, setEditAccountSuccess] = useState<string | null>(null);
  const [isEditAccountLoading, setIsEditAccountLoading] = useState(false);

  const [changePasswordError, setChangePasswordError] = useState<string | null>(null);
  const [changePasswordSuccess, setChangePasswordSuccess] = useState<string | null>(null);
  const [isChangePasswordLoading, setIsChangePasswordLoading] = useState(false);

  const [deleteAccountError, setDeleteAccountError] = useState<string | null>(null);
  const [isDeleteAccountLoading, setIsDeleteAccountLoading] = useState(false);

  const [accountAddresses, setAccountAddresses] = useState<AddressResponse[]>([]);

  const [addressError, setAddressError] = useState<string | null>(null);
  const [addressSuccess, setAddressSuccess] = useState<string | null>(null);
  const [isAddressLoading, setIsAddressLoading] = useState(false);

  const [showCancelModal, setShowCancelModal] = useState(false);

  async function fetchAddresses() {
    const addresses = await listAddresses();
    setAccountAddresses(addresses);
  }

  useEffect(() => {
    async function fetchUser() {
      const user = await getMe();
      setUser(user);

      setName(user.name);
      setPhone(user.phone);
    }

    fetchUser();
    fetchAddresses();
  }, []);

  function validateAccountData(type: "data" | "password") {
    if (type === "data") {
      if (!phone?.trim()) {
        throw new Error("Insira o celular.");
      }

      if (!name?.trim()) {
        throw new Error("Insira o nome.");
      }
    }

    if (type === "password") {
      if (!currentPassword?.trim()) {
        throw new Error("Insira a senha atual.");
      }

      if (!newPasswordConfirm?.trim()) {
        throw new Error("Insira a confirmação da nova senha.");
      }
    
      if (!newPassword?.trim()) {
        throw new Error("Insira a nova senha.");
      }

      if (newPassword !== newPasswordConfirm) {
        throw new Error("As senhas não coincidem.");
      }
    }
  }

  async function handleEditAccountContacts(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setEditAccountError(null);
    setEditAccountSuccess(null);
    setIsEditAccountLoading(true);

    try {
      validateAccountData("data");

      await updateUser({ phone, name });

      setEditAccountSuccess("Dados atualizados.");

      const user = await getMe();
      setUser(user);
    } catch (error) {
      setEditAccountError((error as Error).message);

      return;
    } finally {
      setIsEditAccountLoading(false);
    }

    setEditAccountSuccess("Dados atualizados.");
  }

  async function handleChangePassword(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setChangePasswordError(null);
    setChangePasswordSuccess(null);
    setIsChangePasswordLoading(true);

    try {
      validateAccountData("password");

      await changePassword({ actualPassword: currentPassword, newPassword });

      setChangePasswordSuccess("Senha alterada.");
      setCurrentPassword("");
      setNewPassword("");
      setNewPasswordConfirm("");
    } catch (error) {
      setChangePasswordError((error as Error).message);

      return;
    } finally {
      setIsChangePasswordLoading(false);
    }
  }

  async function cancelAccount() {
    setShowCancelModal(false);
    setIsDeleteAccountLoading(true);

    try {
      await deleteUser();

      localStorage.removeItem(LocalStorageKeys.ACCESS_TOKEN);
      localStorage.removeItem(LocalStorageKeys.REFRESH_TOKEN);

      router.push("/login");
    } catch (error) {
      setDeleteAccountError((error as Error).message);

      return;
    } finally {
      setIsDeleteAccountLoading(false);
    }
  }

  function handleEnderecoMessage(type: "success" | "error", text: string) {
    setEditAccountError(type === "error" ? text : null);
    setEditAccountSuccess(type === "success" ? text : null);
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Title className="text-2xl font-bold text-(--foreground) sm:text-3xl">Meu perfil</Title>
          <Description>Gerencie seus dados .</Description>
        </div>
      </div>

      <Card className={"rounded-2xl border border-[color-mix(in_oklab,var(--color-primary)_20%,transparent_80%)] p-6 shadow-sm sm:p-8"}>
        <Title complementClassName="mb-5">
          Dados pessoais
        </Title>
        <Form onSubmit={handleEditAccountContacts} className="space-y-5">
          <div>
            <Label id="profile-name">Nome</Label>
            <Input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu nome completo"
            />
          </div>
          <div>
            <Label id="profile-document">CPF</Label>
            <Input
              id="profile-document"
              type="text"
              value={user.document}
              placeholder="000.000.000-00"
              disabled
            />
          </div>
          <div>
            <Label id="profile-phone">
              Celular
            </Label>
            <Input
              id="profile-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(00) 00000-0000"
            />
          </div>
          <div>
            <Label id="profile-email">
              E-mail
            </Label>
            <Input
              id="profile-email"
              type="email"
              value={user.email}
              placeholder="seu@email.com"
              disabled
            />
          </div>
          <Button type="submit" loading={isEditAccountLoading}>
            Salvar alterações
          </Button>
        </Form>

        {/* Feedback */}
        <div className="mt-4">
          {editAccountError && (
            <ErrorMessage>
              {editAccountError}
            </ErrorMessage>
          )}

          {editAccountSuccess && (
            <SuccessMessage>
              {editAccountSuccess}
            </SuccessMessage>
          )}
        </div>
        
      </Card>

      {/* Alterar senha */}
      <Card className={"rounded-2xl border border-[color-mix(in_oklab,var(--color-primary)_20%,transparent_80%)] p-6 shadow-sm sm:p-8"}>
        <Title complementClassName="mb-5">
          Alterar senha
        </Title>
        <Form onSubmit={handleChangePassword} className="space-y-5">
          <div>
            <Label id="profile-current-password">
              Senha atual
            </Label>
            <Input
              id="profile-current-password"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <div>
            <Label id="profile-new-password">
              Nova senha
            </Label>
            <Input
              id="profile-new-password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
            />
          </div>
          <div>
            <Label id="profile-confirm-new-password">
              Confirmar nova senha
            </Label>
            <Input
              id="profile-confirm-new-password"
              type="password"
              value={newPasswordConfirm}
              onChange={(e) => setNewPasswordConfirm(e.target.value)}
              placeholder="Repita a nova senha"
            />
          </div>
          <Button type="submit" loading={isChangePasswordLoading}>
            Alterar senha
          </Button>
        </Form>

        {/* Feedback */}
        <div className="mt-4">
          {changePasswordError && (
            <ErrorMessage>
              {changePasswordError}
            </ErrorMessage>
          )}

          {changePasswordSuccess && (
            <SuccessMessage>
              {changePasswordSuccess}
            </SuccessMessage>
          )}
        </div>
      </Card>

      {/* Endereços */}
      <AccountAddresses
        addresses={accountAddresses}
        isLoading={isAddressLoading}
        setError={setAddressError}
        setSuccess={setAddressSuccess}
        fetchAddresses={fetchAddresses}
      />

      {/* Cancelar conta */}
      <Card className={"rounded-2xl border border-[color-mix(in_oklab,#dc2626_25%,transparent_75%)] p-6 sm:p-8"}>
        <Title className="mb-2 text-lg font-semibold text-[#991b1b]">
          Cancelar conta
        </Title>
        <Description className="mb-5 text-sm text-[#b91c1c]/90">
          Ao cancelar, você perderá acesso aos dados e ao histórico. Esta ação não
          pode ser desfeita.
        </Description>
        <Button
          type="button"
          onClick={() => setShowCancelModal(true)}
          className="rounded-xl border border-[#dc2626] bg-white px-5 py-2.5 text-sm font-medium text-[#dc2626] transition hover:bg-[#fee2e2] focus:outline-none focus:ring-2 focus:ring-[#dc2626] focus:ring-offset-2"
          disableStyle={true}
          loading={isDeleteAccountLoading}
        >
          Cancelar minha conta
        </Button>

        {deleteAccountError && (
          <ErrorMessage>
            {deleteAccountError}
          </ErrorMessage>
        )}
      </Card>

      {/* Modal cancelar */}
      {showCancelModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          aria-modal
          role="dialog"
          aria-labelledby="modal-title"
          onClick={() => setShowCancelModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#fecaca] bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="modal-title" className="text-lg font-semibold text-[#991b1b]">
              Cancelar conta?
            </h3>
            <p className="mt-2 text-sm text-[color-mix(in_oklab,var(--foreground)_70%,transparent_30%)]">
              Tem certeza que deseja cancelar sua conta? Todos os seus dados serão
              perdidos e esta ação não pode ser desfeita.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowCancelModal(false)}
                className="flex-1 rounded-xl border border-[color-mix(in_oklab,var(--foreground)_15%,transparent)] py-2.5 text-sm font-medium text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)] focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2"
              >
                Não, voltar
              </button>
              <button
                type="button"
                onClick={cancelAccount}
                className="flex-1 rounded-xl bg-[#dc2626] py-2.5 text-sm font-semibold text-white transition hover:bg-[#b91c1c] focus:outline-none focus:ring-2 focus:ring-[#dc2626] focus:ring-offset-2"
              >
                Sim, cancelar conta
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
