export enum TaskStatus {
  Completed = "completed",
  Downloading = "downloading",
  Failed = "failed",
  Queued = "queued",
  Uploading = "uploading",
  Extracting = "extracting",
  Archiving = "archiving",
}

export interface Mirror {
  task_id: string;
  download_id: string;
  upload_id: string;
  initiated_by_user_id: string;
  size_bytes: number;
  name: string;
  is_public: boolean;
  status: TaskStatus;
  created_at_utc: string;
  updated_at_utc: string;
}
