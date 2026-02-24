/**
 * Tipos de payload para endpoints de usuário (API).
 */

import { BaseModel } from "./base";

export type User = Partial<BaseModel> & {
  email: string;
  document: string;
  phone: string;
  name: string;
  password?: string;
};

export type CreateUserPayload = {
  email: string;
  document: string;
  phone: string;
  name: string;
  password: string;
};

export type UpdateUserPayload = {
  document?: string;
  phone?: string;
  name?: string;
  password?: string;
};

export type ValidateEmailPayload = {
  verificationCode: string;
};

export type ChangePasswordPayload = {
  actualPassword: string;
  newPassword: string;
};

export type SendRecoveryPasswordCodePayload = {
  email: string;
};

export type RecoveryPasswordPayload = {
  email: string;
  newPassword: string;
  verificationCode: string;
};
