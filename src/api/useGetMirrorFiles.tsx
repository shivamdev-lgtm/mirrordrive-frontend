import { useAxiosAuth } from "./client";
import {
  useQuery,
  UseQueryOptions,
  UseQueryResult,
} from "@tanstack/react-query";
import { IMirrorItem, MirrorItem } from "@/models/MirrorItem";
import { AxiosInstance } from "axios";

interface GetMirrorFilesResponse {
  data: { files: MirrorItem[] };
}

interface GetMirrorFilesAPIResponse {
  files: IMirrorItem[];
}

export const fetchGetMirrorFiles = async (
  client: AxiosInstance,
  task_id: string
): Promise<GetMirrorFilesResponse> => {
  const res = await client.get<GetMirrorFilesAPIResponse>(
    `/mirror/${task_id}/files`
  );

  return {
    data: {
      files: res.data.files.map((item: IMirrorItem) => new MirrorItem(item)),
    },
  };
};

export const useGetMirrorFiles = (
  taskID: string,
  options: Partial<UseQueryOptions<GetMirrorFilesResponse>> = {}
): UseQueryResult<GetMirrorFilesResponse> => {
  const client = useAxiosAuth();
  return useQuery<GetMirrorFilesResponse>({
    queryFn: () => fetchGetMirrorFiles(client, taskID),
    ...options,
    queryKey: ["get-mirror-files", taskID],
    staleTime: 1000 * 60 * 30, // 30 minutes
  });
};
