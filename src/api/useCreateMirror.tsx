import {
  useMutation,
  UseMutationOptions,
  UseMutationResult,
  useQueryClient,
} from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useAxiosAuth } from "./client";

interface MirrorResponse {
  status: string;
  task_id: string;
}

export type MirrorRequest = {
  URL: string;
  post_download_task: "none" | "extract" | "archive";
};

export function useEnqueueMirrorMutation(
  options: UseMutationOptions<MirrorResponse, AxiosError, MirrorRequest> = {}
): UseMutationResult<MirrorResponse, AxiosError, MirrorRequest> {
  const privateAxios = useAxiosAuth();
  const queryClient = useQueryClient(); // Adjust based on your actual query client

  return useMutation<MirrorResponse, AxiosError, MirrorRequest>({
    mutationFn: async (data: MirrorRequest) => {
      const res = await privateAxios.post<MirrorResponse>("/mirror", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mirrors"] });
    },
    ...options,
  });
}
