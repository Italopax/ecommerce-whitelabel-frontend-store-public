import { cache } from "react";
import { getStoreConfig as getStoreConfigService } from "@/services";
import type {
  Contact,
  ContactApi,
  StoreConfig,
  StoreConfigApiResponse,
} from "@/models/types/store-config";

const DEFAULT_PRIMARY = "#2ec59f";
const DEFAULT_SECONDARY = "#dff5eb";
const DEFAULT_BG = "#f6f9fb";
const DEFAULT_FG = "#111827";

const DEFAULT_CONTACT: Contact = {
  email: "contato@minhaloja.com",
  phone: "(00) 0000-0000",
  address: "",
  businessHours: "Seg - Sex: 9h às 18h",
};

const FALLBACK_CONFIG: StoreConfig = {
  name: "Minha Loja",
  description:
    "Sua loja white-label. Customize nome, descrição, contato e cores pela API /storeConfig.",
  contact: DEFAULT_CONTACT,
  primaryColor: DEFAULT_PRIMARY,
  secondaryColor: DEFAULT_SECONDARY,
  backgroundColor: DEFAULT_BG,
  foregroundColor: DEFAULT_FG,
};

function validHex(v?: string): string | undefined {
  if (!v) return undefined;
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(v) ? v : undefined;
}

function normalizeContact(c?: ContactApi): Contact {
  return {
    email: (c?.email?.trim() && c.email) || DEFAULT_CONTACT.email,
    phone: (c?.phone?.trim() && c.phone) || DEFAULT_CONTACT.phone,
    address: (c?.address?.trim() && c.address) || DEFAULT_CONTACT.address,
    businessHours: (c?.businessHours?.trim() && c.businessHours) || DEFAULT_CONTACT.businessHours,
  };
}

function normalizeFromApi(api: StoreConfigApiResponse): Partial<StoreConfig> {
  const primary = validHex(api.primaryColor);
  const secondary = validHex(api.secondaryColor);
  return {
    name: api.name?.trim() || undefined,
    description: api.description?.trim() || undefined,
    contact: normalizeContact(api.contact),
    primaryColor: primary,
    secondaryColor: secondary,
    backgroundColor: DEFAULT_BG,
    foregroundColor: DEFAULT_FG,
  };
}

/**
 * Obtém a config da loja (nome, descrição, contato, cores) da API.
 * Usa defaults em falha ou campos ausentes. Cacheado por request (React cache).
 */
export const getStoreConfig = cache(async (): Promise<StoreConfig> => {
  try {
    const data = await getStoreConfigService();
    const normalized = normalizeFromApi(data as StoreConfigApiResponse);
    return { ...FALLBACK_CONFIG, ...normalized };
  } catch {
    return FALLBACK_CONFIG;
  }
});
