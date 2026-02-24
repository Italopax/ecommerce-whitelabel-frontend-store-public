import { getInstance } from "@/utils/instance";

export async function login({ email, password }: { email: string; password: string }) {
  const instance = getInstance();

  const { data } = await instance.post("/auth/login", { email, password }).catch((error) => {
    throw error;
  });

  return data;
}

export async function refreshToken({ refreshToken }: { refreshToken: string }) {
  const instance = getInstance();

  const { data } = await instance.post("/auth/refresh-token", { refreshToken }).catch((error) => {
    throw error;
  });

  return data;
}