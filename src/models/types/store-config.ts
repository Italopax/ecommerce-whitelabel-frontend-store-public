/**
 * Tipos da configuração da loja (nome, descrição, contato, cores).
 * Estrutura pensada para desacoplamento: API retorna parciais, app usa defaults.
 */

export type StoreConfigApiResponse = {
  storeName?: string;
  description?: string;
  logoUrl?: string;
  primaryColor?: string;
  secondaryColor?: string;
  contactPhone?: string;
  contactEmail?: string;
  shippingFee?: string;
};

export type RecoveryPasswordStore = {
  email?: string;
};
