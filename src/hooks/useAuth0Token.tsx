import { useAuth0 } from "@auth0/auth0-react";
import { useCallback } from "react";

export function useAuth0Token() {
  const { getAccessTokenSilently, getAccessTokenWithPopup } = useAuth0();

  const getToken = useCallback(async (): Promise<string> => {
    try {
      return await getAccessTokenSilently({
        authorizationParams: {
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        },
      });
    } catch (err) {
      if (err.error === "consent_required") {
        return (
          (await getAccessTokenWithPopup({
            authorizationParams: {
              audience: import.meta.env.VITE_AUTH0_AUDIENCE,
            },
          })) ?? ""
        );
      }
      throw err;
    }
  }, [getAccessTokenSilently, getAccessTokenWithPopup]);

  return getToken;
}
