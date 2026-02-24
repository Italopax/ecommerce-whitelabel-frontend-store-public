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
import { login } from "@/services/auth";
import { LocalStorageKeys, PublicRoutes } from "@/models/enums";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function getValidationError(): string | null {
    if (!email?.trim() || !email.includes("@")) return "Insira um e-mail válido.";
    if (!password || password.length < 6) return "A senha deve ter pelo menos 6 caracteres.";

    return null;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const validationError = getValidationError();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);
    try {
      const { accessToken, refreshToken } = await login({ email, password });

      localStorage.setItem(LocalStorageKeys.ACCESS_TOKEN, accessToken);
      localStorage.setItem(LocalStorageKeys.REFRESH_TOKEN, refreshToken);

      router.push(PublicRoutes.PRODUCTS);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Title>Entrar</Title>
      <Description>Use seu e-mail e senha para acessar.</Description>

      <div>
        <Label id="login-email">E-mail</Label>
        <Input
          id="login-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="seu@email.com"
        />
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <Label id="login-password">Senha</Label>
          <CustomLink href="/recuperar-senha">Esqueci minha senha</CustomLink>
        </div>
        <Input
          id="login-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        />
      </div>

      {error && <Error>{error}</Error>}

      <Button type="submit">
        {isLoading ? <Loading /> : "Entrar"}
      </Button>

      <Description center>
        Ainda não tem conta? <CustomLink href="/criar-conta">Criar conta</CustomLink>
      </Description>
    </Form>
  );
}
