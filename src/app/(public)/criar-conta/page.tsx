"use client";

import { useState, FormEvent } from "react";
import Button from "@/components/ui/button";
import Loading from "@/components/ui/loading";
import Error from "@/components/ui/error";
import Label from "@/components/ui/label";
import Input from "@/components/ui/input";
import Form from "@/components/ui/form";
import Title from "@/components/ui/title";
import Description from "@/components/ui/description";
import CustomLink from "@/components/ui/link";
import { createUser } from "@/services";
import { useRouter } from "next/navigation";
import { PublicRoutes } from "@/models/enums";

export default function CreateAccountPage() {
  const [name, setName] = useState("");
  const [cpf, setCpf] = useState("");
  const [cellphone, setCellphone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  function getValidationError(): string | null {
    if (!name?.trim()) return "Insira seu nome.";
    if (!cpf?.trim()) return "Insira o CPF.";
    if (!cellphone?.trim()) return "Insira o celular.";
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
      await createUser({ name, document: cpf, phone: cellphone, email, password });
      router.push(PublicRoutes.LOGIN);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Form
      onSubmit={handleSubmit}
    >
      <Title>Criar conta</Title>
      <Description>Preencha os dados abaixo para se cadastrar.</Description>

      <div>
        <Label id="cadastro-nome">
          Nome
        </Label>
        <Input
          id="cadastro-nome"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Seu nome completo"
        />
      </div>

      <div>
        <Label id="cadastro-cpf">
          CPF
        </Label>
        <Input
          id="cadastro-cpf"
          type="text"
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
          placeholder="000.000.000-00"
        />
      </div>

      <div>
        <Label id="cadastro-celular">
          Celular
        </Label>
        <Input
          id="cadastro-celular"
          type="tel"
          value={cellphone}
          onChange={(e) => setCellphone(e.target.value)}
          placeholder="(00) 00000-0000"
        />
      </div>

      <div>
        <Label id="cadastro-email">
          E-mail
        </Label>
        <Input
          id="cadastro-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="seu@email.com"
        />
      </div>

      <div>
        <Label id="cadastro-senha">
          Senha
        </Label>
        <Input
          id="cadastro-senha"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Mínimo 6 caracteres"
        />
      </div>

      {error && (
        <Error>{error}</Error>
      )}

      <Button type="submit">
        { isLoading ? <Loading /> : "Criar conta" }
      </Button>

      <Description center>
        Já tem conta?{" "}
        <CustomLink href="/login">Entrar</CustomLink>
      </Description>
    </Form>
  );
}
