import {
  useQuery,
  UseQueryOptions,
  UseQueryResult,
} from "@tanstack/react-query";
import { useAxiosAuth } from "./client";
import { AxiosError } from "axios";
import { IMirror, Mirror, TaskStatus } from "@/models/Mirror";

interface MirrorsResponse {
  data: { mirrors: Mirror[] };
}

interface IMirrorResponse {
  mirrors: IMirror[];
}

export const useGetUserMirrors = (
  options: Partial<UseQueryOptions<MirrorsResponse, AxiosError>> = {},
  statusFilters: TaskStatus[] = []
): UseQueryResult<MirrorsResponse, AxiosError> => {
  const privateAxios = useAxiosAuth();

  const fetchMirrors = async (): Promise<MirrorsResponse> => {
    try {
      const response = await privateAxios.get<IMirrorResponse>(
        "/users/mirrors",
        {
          params:
            statusFilters.length > 0 ? { status: statusFilters.join(",") } : {},
        }
      );
      return {
        data: {
          ...response.data,
          mirrors: response.data.mirrors.map((m) => new Mirror(m)),
        },
      };
    } catch (error) {
      console.error("Error fetching mirrors:", error);
      throw error;
    }
  };

  return useQuery<MirrorsResponse, AxiosError>({
    queryKey: ["mirrors", statusFilters],
    queryFn: fetchMirrors,
    ...options,
  });
};
