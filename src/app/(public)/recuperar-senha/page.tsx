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
import { sendRecoveryPasswordCode } from "@/services/user";

export default function RecoverPasswordPage() {
  const router = useRouter();

  const { setRecoveryPasswordData } = useGlobalContext();

  const [email, setEmail] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function validateFormData(): string | null {
    if (!email?.trim() || !email.includes("@")) return "Insira um e-mail válido.";

    return null;
  }

  async function handleFirstStep(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const validationError = validateFormData();

    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);

    try {
      await sendRecoveryPasswordCode({ email });

      setRecoveryPasswordData({ email });
      
      router.push(PublicRoutes.RECOVER_PASSWORD_CHANGE_PASSWORD);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Form onSubmit={handleFirstStep}>
      <Title>Recuperar senha</Title>
      <Description>
        Informe o e-mail da sua conta. Enviaremos um código para você redefinir a senha.
      </Description>

      <div>
        <Label id="recuperar-email">E-mail</Label>
        <Input
          id="recuperar-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="seu@email.com"
        />
      </div>

      {error && <Error>{error}</Error>}

      <Button type="submit">
        {isLoading ? <Loading /> : "Enviar código"}
      </Button>

      <Description center>
        Lembrou da senha? <CustomLink href="/login">Entrar</CustomLink>
      </Description>
    </Form>
  );
}
