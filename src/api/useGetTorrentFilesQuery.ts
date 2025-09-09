import { TorrentFile, TorrentInfo } from "@/models/TorrentInfo";
import { useQuery } from "@tanstack/react-query";
import bencode from "bencode";

export const parseTorrentFromFile = async (
  file?: File
): Promise<TorrentInfo> => {
  if (!file) throw new Error("No file provided");

  const arrayBuffer = await file.arrayBuffer();
  const decoded = bencode.decode(new Uint8Array(arrayBuffer));

  const info = decoded["info"];
  if (!info) throw new Error("Invalid torrent file: missing info dict");

  let files: TorrentFile[] = [];
  if (info.files) {
    files = info.files.map((f: any) => ({
      path: f.path.map((p: Uint8Array | string) =>
        p instanceof Uint8Array ? new TextDecoder("utf-8").decode(p) : p
      ),
      length: f.length,
    }));
  } else if (info.length) {
    files = [
      {
        path: [
          info.name instanceof Uint8Array
            ? new TextDecoder("utf-8").decode(info.name)
            : info.name ?? "unknown",
        ],
        length: info.length,
      },
    ];
  }

  return {
    name:
      info.name instanceof Uint8Array
        ? new TextDecoder("utf-8").decode(info.name)
        : info.name,
    files,
  };
};

export const useGetTorrentFilesQuery = (file?: File, enabled = true) => {
  return useQuery({
    queryKey: ["torrent-file-info", file?.name, file?.size, file?.lastModified],
    queryFn: () => parseTorrentFromFile(file),
    enabled: enabled && !!file,
  });
};
