import { array, object, string, enum as zenum } from "zod";

export const MirrorRequestSchema = object({
  URL: string().min(1, "URL is required").url("Invalid URL"),
  mirrorType: zenum(["normal", "torrent", "ytdl"]).default("normal"),
  selectedFiles: array(string()).optional(),
  postDownloadTask: zenum(["none", "extract", "archive"]).default("none"),
});
