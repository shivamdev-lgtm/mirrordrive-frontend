import { useAuth0 } from "@auth0/auth0-react";
import axios from "axios";

export const publicClient = axios.create({
  baseURL: `${import.meta.env.VITE_BASE_URL}/api`,
});

export const useAxiosAuth = () => {
  const { getAccessTokenSilently, getAccessTokenWithPopup } = useAuth0();

  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL + "/api",
  });

  axiosInstance.interceptors.request.use(async (config) => {
    let token = "";

    try {
      token = await getAccessTokenSilently({
        authorizationParams: {
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        },
      });
    } catch (err) {
      if (err.error === "consent_required") {
        token = await getAccessTokenWithPopup({
          authorizationParams: {
            audience: import.meta.env.VITE_AUTH0_AUDIENCE,
          },
        });
      } else {
        throw err;
      }
    }

    console.log("Retrieved token:", token);

    config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  return axiosInstance;
};
