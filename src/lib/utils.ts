import { FileNode } from "@/models/FileNode";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format bytes as human-readable text.
 *
 * @param bytes Number of bytes.
 * @param si True to use metric (SI) units, aka powers of 1000. False to use
 *           binary (IEC), aka powers of 1024.
 * @param dp Number of decimal places to display.
 *
 * @return Formatted string.
 */
export const humanFileSize = (
  bytes?: number | null,
  si: boolean = false,
  dp: number = 1
) => {
  if (bytes === undefined || bytes === null) {
    return "0 B";
  }

  const thresh = si ? 1000 : 1024;

  if (Math.abs(bytes) < thresh) {
    return bytes + " B";
  }

  const units = si
    ? ["kB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"]
    : ["KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"];
  let u = -1;
  const r = 10 ** dp;

  do {
    bytes /= thresh;
    ++u;
  } while (
    Math.round(Math.abs(bytes) * r) / r >= thresh &&
    u < units.length - 1
  );

  return bytes.toFixed(dp) + " " + units[u];
};

/**
 * Convert a timestamp to a human-readable time difference
 * @param timestamp - Date, ISO string, or epoch milliseconds
 * @returns string like "5 minutes ago", "2 days ago"
 */
export const timeAgo = (timestamp: number | string | Date): string => {
  const now = new Date().getTime();
  const inputTime =
    timestamp instanceof Date
      ? timestamp.getTime()
      : typeof timestamp === "string"
      ? new Date(timestamp).getTime()
      : timestamp;

  const diff = now - inputTime;

  if (isNaN(inputTime)) {
    throw new Error("Invalid timestamp");
  }

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (seconds < 60) return "just now";
  if (minutes < 60) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
  if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  if (days < 7) return `${days} day${days > 1 ? "s" : ""} ago`;
  if (weeks < 5) return `${weeks} week${weeks > 1 ? "s" : ""} ago`;
  if (months < 12) return `${months} month${months > 1 ? "s" : ""} ago`;
  return `${years} year${years > 1 ? "s" : ""} ago`;
};

export const formatETA = (seconds: number): string => {
  if (seconds <= 0) return "0s";

  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  const parts: string[] = [];
  if (hrs > 0) parts.push(`${hrs}h`);
  if (mins > 0) parts.push(`${mins}m`);
  if (secs > 0 && hrs === 0) parts.push(`${secs}s`); // show seconds only if < 1h

  return parts.join(" ") + " left";
};

/**
 * Check if a string contains a valid magnet link.
 */
export const isMagnet = (str: string): boolean => {
  if (!str) return false;

  // Basic magnet URI pattern (xt=urn:btih: followed by 40-char hex or 32-char base32 hash)
  const magnetRegex =
    /magnet:\?xt=urn:btih:[a-zA-Z0-9]{32,40}(&[a-zA-Z0-9%._-]+=[^&]*)*/i;

  return magnetRegex.test(str);
};

export const buildFileTree = (
  files: { path: string[]; length: number }[]
): FileNode => {
  const root: FileNode = { name: "root", children: {} };
  let counter = 1; // 1-based index

  for (const file of files) {
    let current = root;
    file.path.forEach((segment, idx) => {
      if (!current.children) current.children = {};

      if (!current.children[segment]) {
        current.children[segment] = {
          name: segment,
          ...(idx === file.path.length - 1
            ? {
                length: file.length,
                fullPath: file.path.join("/"),
                index: counter++, // assign index only to files
              }
            : { children: {} }),
        };
      }
      current = current.children[segment];
    });
  }

  return root;
};
