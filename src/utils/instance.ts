import axios from "axios";
import { env } from "@/utils/constants";
import { refreshToken } from "@/services/auth";
import { LocalStorageKeys } from "@/models/enums";

export function getInstance(params?: { useToken?: boolean }) {
  const { useToken } = params || {};

  const instance = axios.create({
    baseURL: env.api.baseUrl || "",
    timeout: 10000,
    headers: {
      "Content-Type": "application/json",
      ...(useToken && { Authorization: `${`Bearer ${localStorage.getItem("accessToken") || ""}`}` }),
    },
  });

  // Interceptor para log de erros e validação
  instance.interceptors.request.use(
    (config) => {
      console.log(`🚀 ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
      return config;
    },
    (error) => {
      console.error("❌ Erro na requisição:", error);
      return Promise.reject(error);
    },
  );

  instance.interceptors.response.use(
    (response) => {
      return response;
    },
    async (error) => {
      if (error.code === "ERR_NETWORK") {
        console.error("❌ Erro de rede. Verifique se o backend está rodando e acessível.");
      } else if (error.response?.status === 401) {
        console.error(`❌ Erro ${error.response?.status}:`, error.response?.data);

        await refreshToken({ refreshToken: localStorage.getItem(LocalStorageKeys.REFRESH_TOKEN) || "" })
          .then((data) => {
            error.config.headers.Authorization = `Bearer ${data.accessToken}`;
            localStorage.setItem(LocalStorageKeys.ACCESS_TOKEN, data.accessToken);

            return instance(error.config);
          }).catch((err) => {
            console.error("❌ Falha ao atualizar token:", err);
          });
      } else {
        console.error("❌ Erro na resposta:", error.message);
      }
      return Promise.reject({
        message: error.response?.data?.errorMessage || error.message || "Erro desconhecido",
      });
    },
  );

  return instance
}
