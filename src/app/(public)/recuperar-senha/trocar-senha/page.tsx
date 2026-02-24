"use client";

import { FormEvent, useState } from "react";
import Button from "@/components/ui/button";
import Loading from "@/components/ui/loading";
import Error from "@/components/ui/error";
import Label from "@/components/ui/label";
import Input from "@/components/ui/input";
import Form from "@/components/ui/form";
import Title from "@/components/ui/title";
import Description from "@/components/ui/description";
import CustomLink from "@/components/ui/link";
import { PublicRoutes } from "@/models/enums";
import { useRouter } from "next/navigation";
import { useGlobalContext } from "@/store/context";
import { recoveryPassword } from "@/services";

export default function RecoverPasswordPage() {
  const router = useRouter();

  const { recoveryPasswordData, setRecoveryPasswordData } = useGlobalContext();
  const { email = "" } = recoveryPasswordData;

  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function validateFormData(): string | null {
    if (!code?.trim()) return "Insira o código que você recebeu por e-mail.";
    if (!newPassword || newPassword.length < 6) return "A nova senha deve ter pelo menos 6 caracteres.";
    if (newPassword !== confirmPassword) return "As senhas não coincidem.";

    return null;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const validationError = validateFormData();

    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);

    try {
      await recoveryPassword({ email, newPassword, verificationCode: code });
      
      setRecoveryPasswordData({ email: undefined });
      router.push(PublicRoutes.RECOVER_PASSWORD_SUCCESS);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  }

  function backToFirstStep() {
    router.push(PublicRoutes.RECOVER_PASSWORD);
    setCode("");
    setNewPassword("");
    setConfirmPassword("");
    setError(null);
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Title>Nova senha</Title>
      <Description>
        Enviamos um código para <strong className="text-(--foreground)">{email}</strong>.
        Insira-o abaixo junto com sua nova senha.
      </Description>

      <div>
        <Label id="recuperar-codigo">Código de validação</Label>
        <Input
          id="recuperar-codigo"
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Código recebido por e-mail"
        />
      </div>

      <div>
        <Label id="recuperar-nova-senha">Nova senha</Label>
        <Input
          id="recuperar-nova-senha"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="Mínimo 6 caracteres"
        />
      </div>

      <div>
        <Label id="recuperar-confirmar">Confirmar nova senha</Label>
        <Input
          id="recuperar-confirmar"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Repita a nova senha"
        />
      </div>

      {error && <Error>{error}</Error>}

      <Button type="submit">
        {isLoading ? <Loading /> : "Redefinir senha"}
      </Button>

      <Description center>
        <button
          type="button"
          onClick={backToFirstStep}
          className="font-medium transition hover:opacity-90"
          style={{ color: "var(--color-primary)" }}
        >
          Usar outro e-mail
        </button>
        {" · "}
        <CustomLink href="/login">Voltar ao login</CustomLink>
      </Description>
    </Form>
  );
}
