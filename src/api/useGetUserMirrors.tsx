import {
  useQuery,
  UseQueryOptions,
  UseQueryResult,
} from "@tanstack/react-query";
import { useAxiosAuth } from "./client";
import { AxiosError } from "axios";
import { Mirror, TaskStatus } from "@/models/Mirror";

interface MirrorsResponse {
  mirrors: Mirror[];
}

export const useGetUserMirrors = (
  options: Partial<UseQueryOptions<MirrorsResponse, AxiosError>> = {},
  status: TaskStatus[] = []
): UseQueryResult<MirrorsResponse, AxiosError> => {
  const privateAxios = useAxiosAuth();

  const fetchMirrors = async (): Promise<MirrorsResponse> => {
    try {
      const response = await privateAxios.get<MirrorsResponse>(
        "/users/mirrors",
        {
          params: status.length > 0 ? { status: status.join(",") } : {},
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching mirrors:", error);
      throw error;
    }
  };

  return useQuery<MirrorsResponse, AxiosError>({
    queryKey: ["mirrors"],
    queryFn: fetchMirrors,
    ...options,
  });
};
