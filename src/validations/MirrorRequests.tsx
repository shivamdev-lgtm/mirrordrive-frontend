import { z } from "zod";
import { object, string, array, number, any, union } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPE = "application/x-bittorrent";

export const MirrorRequestSchema = object({
  URL: union([z.literal(""), string().trim().url("Enter a valid link.")]),
  mirrorType: z.enum(["normal", "torrent", "ytdl"]).default("normal"),
  selectedFiles: array(number()).optional(),
  postDownloadTask: z.enum(["none", "extract", "archive"]).default("none"),
  file: any()
    .refine(
      (file) => !file || file.size <= MAX_FILE_SIZE,
      `Max file size is 5MB.`
    )
    .refine(
      (file) => !file || file.type === ACCEPTED_FILE_TYPE,
      "Only .torrent files are accepted."
    )
    .optional(),
}).refine((data) => data.URL || data.file, {
  message: "Add a link or choose a .torrent file.",
  path: ["URL"], // error will be associated with the URL field
});
