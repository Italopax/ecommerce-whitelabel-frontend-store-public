# E-commerce White-label — Loja (Store)

Frontend da loja em Next.js + Tailwind. Nome, descrição, contato e cores (primária/secundária) vêm da API `/storeConfig`, com valores default quando indisponível.

## Setup

```bash
npm install
cp env.example .env.local
# Edite .env.local e defina NEXT_PUBLIC_API_BASE_URL (ex.: https://api.seu-dominio.com)
```

## Scripts

- `npm run dev` — dev em `http://localhost:3001`
- `npm run build` — build de produção
- `npm run start` — serve do build na porta 3001

## API esperada

`GET {NEXT_PUBLIC_API_BASE_URL}/storeConfig` deve retornar JSON no formato:

```json
{
  "name": "Nome da Loja",
  "description": "Descrição da loja.",
  "contact": {
    "email": "contato@loja.com",
    "phone": "(11) 99999-9999",
    "address": "Rua X, 123"
  },
  "primaryColor": "#2ec59f",
  "secondaryColor": "#dff5eb"
}
```

Todos os campos são opcionais. Em falha de rede ou campos ausentes, a app usa os defaults definidos em `src/lib/store-config.ts`.

## Estrutura (desacoplamento)

- **`src/types/store-config.ts`** — Tipos da API (`StoreConfigApiResponse`) e da app (`StoreConfig`).
- **`src/services/http.ts`** — Cliente HTTP; `getStoreConfigApi()` chama `/storeConfig`.
- **`src/lib/store-config.ts`** — `getStoreConfig()`: busca, normaliza, aplica defaults, cache por request (`React.cache`).
- **Layout** — Lê `getStoreConfig`, injeta CSS vars (`--color-primary`, `--color-secondary`, etc.) no `body`.
- **Página** — Uma única rota `/` que exibe nome, descrição e contato da loja, usando as cores do tema.
