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
  url: string;
  post_download_task: "none" | "extract" | "archive";
  file?: File;
  selected_files?: number[]; // array of file indices (1-based). Ignored for non torrent mirrors and by default all files are selected
};

export function useEnqueueMirrorMutation(
  options: UseMutationOptions<MirrorResponse, AxiosError, MirrorRequest> = {}
): UseMutationResult<MirrorResponse, AxiosError, MirrorRequest> {
  const privateAxios = useAxiosAuth();
  const queryClient = useQueryClient();

  return useMutation<MirrorResponse, AxiosError, MirrorRequest>({
    ...options,
    mutationFn: async (data: MirrorRequest) => {
      const res = await privateAxios.postForm<MirrorResponse>("/mirror", data);
      return res.data;
    },
    onSuccess: async (data, variables, context) => {
      await queryClient.invalidateQueries({ queryKey: ["mirrors"] });
      await queryClient.refetchQueries({ queryKey: ["mirrors"], type: "active" });
      await options.onSuccess?.(data, variables, context);
    },
  });
}
