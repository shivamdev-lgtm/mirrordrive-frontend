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

interface GetMirrorsParams {
  status?: TaskStatus[];
  limit?: number;
  page?: number;
  order_by?: string;
  order?: "asc" | "desc";
}

export const useGetUserMirrors = (
  options: Partial<UseQueryOptions<MirrorsResponse, AxiosError>> = {},
  queryParams: GetMirrorsParams
): UseQueryResult<MirrorsResponse, AxiosError> => {
  const privateAxios = useAxiosAuth();

  const fetchMirrors = async (): Promise<MirrorsResponse> => {
    try {
      const response = await privateAxios.get<IMirrorResponse>(
        "/users/mirrors",
        {
          params: {
            ...queryParams,
            status:
              (queryParams.status?.length ?? 0) > 0
                ? queryParams.status?.join(",")
                : undefined,
          },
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
    queryKey: [
      "mirrors",
      queryParams.limit,
      queryParams.page,
      queryParams.status,
      queryParams.order_by,
      queryParams.order,
    ],
    queryFn: fetchMirrors,
    ...options,
  });
};
