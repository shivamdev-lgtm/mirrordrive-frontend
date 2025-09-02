import { useAuth0Token } from "@/hooks/useAuth0Token";
import axios from "axios";

export const publicClient = axios.create({
  baseURL: `${import.meta.env.VITE_BASE_URL}/api`,
});

export const useAxiosAuth = () => {
  const getToken = useAuth0Token();

  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL + "/api",
  });

  axiosInstance.interceptors.request.use(async (config) => {
    config.headers.Authorization = `Bearer ${await getToken()}`;
    return config;
  });

  return axiosInstance;
};
