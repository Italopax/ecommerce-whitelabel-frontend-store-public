import { getInstance } from "@/utils/instance";
import type {
  CreateUserPayload,
  UpdateUserPayload,
  ValidateEmailPayload,
  ChangePasswordPayload,
  SendRecoveryPasswordCodePayload,
  RecoveryPasswordPayload,
} from "@/models/types/user";

export async function createUser(payload: CreateUserPayload) {
  const instance = getInstance();

  const { data } = await instance.post("/user", payload).catch((error) => {
    throw error;
  });

  return data;
}

export async function validateEmail(payload: ValidateEmailPayload) {
  const instance = getInstance({ useToken: true });

  await instance.post("/user/validate-email", payload).catch((error) => {
    throw error;
  });
}

export async function resendEmailVerificationCode() {
  const instance = getInstance({ useToken: true });

  await instance.post("/user/resend-verification-code").catch((error) => {
    throw error;
  });
}

export async function getMe() {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.get("/user/me").catch((error) => {
    throw error;
  });

  return data;
}

export async function deleteUser() {
  const instance = getInstance({ useToken: true });

  await instance.delete("/user").catch((error) => {
    throw error;
  });
}

export async function updateUser(payload: UpdateUserPayload) {
  const instance = getInstance({ useToken: true });

  await instance.put("/user", payload).catch((error) => {
    throw error;
  });
}

export async function changePassword(payload: ChangePasswordPayload) {
  const instance = getInstance({ useToken: true });

  await instance.patch("/user/change-password", payload).catch((error) => {
    throw error;
  });
}

export async function sendRecoveryPasswordCode(payload: SendRecoveryPasswordCodePayload) {
  const instance = getInstance();

  await instance.post("/user/send-recovery-password-code", payload).catch((error) => {
    throw error;
  });
}

export async function recoveryPassword(payload: RecoveryPasswordPayload) {
  const instance = getInstance();

  await instance.post("/user/recovery-password", payload).catch((error) => {
    throw error;
  });
}
