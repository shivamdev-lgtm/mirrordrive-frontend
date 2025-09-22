import {
  useQuery,
  UseQueryOptions,
  UseQueryResult,
} from "@tanstack/react-query";
import { useAxiosAuth } from "./client";
import { AxiosError } from "axios";
import { IMirror, Mirror, TaskStatus } from "@/models/Mirror";

interface MirrorsResponse {
  data: { mirrors: Mirror[]; total_count: number; total_pages: number };
}

interface IMirrorResponse {
  mirrors: IMirror[];
  total_count: number;
  total_pages: number;
}

export enum GetMirrorsOrderByField {
  CreatedAt = "created_at_utc",
  UpdatedAt = "updated_at_utc",
  Status = "status",
  PostDownloadTask = "post_download_task",
  Name = "name",
  Size = "size",
}

export interface GetMirrorsParams {
  status?: TaskStatus[];
  limit?: number;
  page?: number;
  order_by?: GetMirrorsOrderByField;
  order?: "asc" | "desc";
  s?: string; // search query
}

export const useGetUserMirrors = (
  queryParams: GetMirrorsParams,
  options: Partial<UseQueryOptions<MirrorsResponse, AxiosError>> = {}
): UseQueryResult<MirrorsResponse, AxiosError> => {
  const privateAxios = useAxiosAuth();

  const fetchMirrors = async (): Promise<MirrorsResponse> => {
    const response = await privateAxios.get<IMirrorResponse>("/users/mirrors", {
      params: {
        ...queryParams,
        status:
          (queryParams.status?.length ?? 0) > 0
            ? queryParams.status?.join(",")
            : undefined,
      },
    });
    return {
      data: {
        ...response.data,
        mirrors: response.data.mirrors.map((m) => new Mirror(m)),
      },
    };
  };

  return useQuery<MirrorsResponse, AxiosError>({
    queryKey: [
      "mirrors",
      queryParams.limit,
      queryParams.page,
      queryParams.status,
      queryParams.order_by,
      queryParams.order,
      queryParams.s,
    ],
    queryFn: fetchMirrors,
    ...options,
  });
};
