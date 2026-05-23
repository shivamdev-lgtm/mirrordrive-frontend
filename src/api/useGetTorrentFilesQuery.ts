import { TorrentFile, TorrentInfo } from "@/models/TorrentInfo";
import { useQuery } from "@tanstack/react-query";
import bencode from "bencode";

type BencodedText = Uint8Array | string;

type TorrentFileDictionary = {
  path?: BencodedText[];
  length?: number;
};

type TorrentInfoDictionary = {
  files?: TorrentFileDictionary[];
  length?: number;
  name?: BencodedText;
};

type TorrentDictionary = {
  info?: TorrentInfoDictionary;
};

const decodeText = (value?: BencodedText): string => {
  if (value instanceof Uint8Array) {
    return new TextDecoder("utf-8").decode(value);
  }

  return value ?? "unknown";
};

export const parseTorrentFromFile = async (
  file?: File
): Promise<TorrentInfo> => {
  if (!file) throw new Error("No file provided");

  const arrayBuffer = await file.arrayBuffer();
  const decoded = bencode.decode(
    new Uint8Array(arrayBuffer)
  ) as TorrentDictionary;

  const info = decoded.info;
  if (!info) throw new Error("Invalid torrent file: missing info dict");

  let files: TorrentFile[] = [];
  if (info.files) {
    files = info.files.map((f) => ({
      path: f.path?.map(decodeText) ?? ["unknown"],
      length: f.length ?? 0,
    }));
  } else if (info.length) {
    files = [
      {
        path: [decodeText(info.name)],
        length: info.length,
      },
    ];
  }

  return {
    name: decodeText(info.name),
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
