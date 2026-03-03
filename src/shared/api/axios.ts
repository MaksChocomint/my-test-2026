import axios, { AxiosError } from "axios";
import { MOCKAPI_BASE_URL } from "@/shared/config";

const apiClient = axios.create({
  baseURL: MOCKAPI_BASE_URL,
  timeout: 10000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    const serverMessage = error.response?.data?.message;

    if (serverMessage) {
      return Promise.reject(new Error(serverMessage));
    }

    if (error.message) {
      return Promise.reject(new Error(error.message));
    }

    return Promise.reject(new Error("Ошибка запроса"));
  },
);

export { apiClient };
