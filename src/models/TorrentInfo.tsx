export interface ITorrentInfo {
  name: string;
  /**
   * List of files in the torrent. If the torrent is a single file torrent, this will be undefined.
   */
  files?: TorrentFile[];
  /**
   * Total length of all files in the torrent. This is optional and may not be present in all cases.
   */
  length?: number;
}

export interface TorrentFile {
  length: number;
  path: string[];
}

export class TorrentInfo implements ITorrentInfo {
  name: string;
  files?: { length: number; path: string[] }[];
  length?: number;

  constructor(data: ITorrentInfo) {
    this.name = data.name;
    this.files = data.files?.map((f) => ({
      length: f.length,
      path: f.path,
    }));
    this.length = data.length;
  }
}
