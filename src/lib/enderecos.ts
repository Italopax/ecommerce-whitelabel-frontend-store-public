import type { Endereco, EnderecoForm } from "@/models/types/endereco";

export const MOCK_ENDERECOS: Endereco[] = [
  {
    id: "1",
    apelido: "Casa",
    cep: "01310-100",
    logradouro: "Av. Paulista",
    numero: "1000",
    complemento: "Apto 42",
    bairro: "Bela Vista",
    cidade: "São Paulo",
    uf: "SP",
  },
  {
    id: "2",
    apelido: "Trabalho",
    cep: "04538-132",
    logradouro: "Av. Brigadeiro Faria Lima",
    numero: "3477",
    bairro: "Itaim Bibi",
    cidade: "São Paulo",
    uf: "SP",
  },
];

export const emptyEnderecoForm: EnderecoForm = {
  apelido: "",
  cep: "",
  logradouro: "",
  numero: "",
  complemento: "",
  bairro: "",
  cidade: "",
  uf: "",
};

export function formatEndereco(e: Endereco): string {
  const partes = [
    [e.logradouro, e.numero].filter(Boolean).join(", "),
    e.complemento,
    e.bairro,
    [e.cidade, e.uf].filter(Boolean).join(" - "),
    e.cep,
  ].filter(Boolean);
  return partes.join(" · ");
}

export function validateEnderecoForm(form: EnderecoForm): string | null {
  if (!form.cep?.trim()) return "Insira o CEP.";
  if (!form.logradouro?.trim()) return "Insira o logradouro.";
  if (!form.numero?.trim()) return "Insira o número.";
  if (!form.bairro?.trim()) return "Insira o bairro.";
  if (!form.cidade?.trim()) return "Insira a cidade.";
  if (!form.uf?.trim() || form.uf.length !== 2) return "Insira a UF (2 letras).";
  return null;
}
