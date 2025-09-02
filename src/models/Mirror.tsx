import { formatETA, timeAgo } from "@/lib/utils";

export enum TaskStatus {
  Completed = "completed",
  Downloading = "downloading",
  Failed = "failed",
  Cancelled = "cancelled",
  Queued = "queued",
  Uploading = "uploading",
  Extracting = "extracting",
  Archiving = "archiving",
}

export enum PostDownloadTask {
  None = "none",
  Extract = "extract",
  Archive = "archive",
}

export interface FileEntry {
  name: string;
  size_bytes: number;
  selected: boolean;
  is_directory: boolean;
}

export interface IMirror {
  task_id: string;
  url: string;
  download_id: string;
  upload_id?: string;
  upload_url?: string;
  post_download_task: PostDownloadTask;
  initiated_by_user_id: string;
  size_bytes: number;
  completed_length_bytes: number;
  speed: number; // bytes per second
  name: string;
  is_public: boolean;
  status: TaskStatus;
  peer_count?: number;
  seed_count?: number;
  files: FileEntry[];
  created_at_utc: string;
  updated_at_utc: string;
}

export class Mirror implements IMirror {
  task_id: string;
  url: string;
  download_id: string;
  upload_id?: string;
  upload_url?: string;
  post_download_task: PostDownloadTask;
  initiated_by_user_id: string;
  size_bytes: number;
  completed_length_bytes: number;
  /* IO speed in bytes per second */
  speed: number;
  name: string;
  is_public: boolean;
  status: TaskStatus;
  peer_count?: number;
  seed_count?: number;
  files: FileEntry[];
  created_at_utc: string;
  updated_at_utc: string;

  get progress_percentage(): number {
    if (this.size_bytes === 0) return 0;
    return this.completed_length_bytes / this.size_bytes;
  }

  get readable_eta(): string {
    if (this.speed === 0) return "N/A";

    const remainingSeconds =
      (this.size_bytes - this.completed_length_bytes) / this.speed;

    return formatETA(remainingSeconds);
  }

  constructor(data: IMirror) {
    this.task_id = data.task_id;
    this.url = data.url;
    this.download_id = data.download_id;
    this.upload_id = data.upload_id;
    this.upload_url = data.upload_url;
    this.post_download_task = data.post_download_task;
    this.initiated_by_user_id = data.initiated_by_user_id;
    this.size_bytes = data.size_bytes ?? 0;
    this.completed_length_bytes = data.completed_length_bytes ?? 0;
    this.speed = data.speed ?? 0;
    this.name = data.name;
    this.is_public = data.is_public;
    this.status = data.status;
    this.files = data.files ?? [];
    this.peer_count = data.peer_count;
    this.seed_count = data.seed_count;
    this.created_at_utc = data.created_at_utc;
    this.updated_at_utc = data.updated_at_utc;
  }
}
