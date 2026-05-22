import { Mirror, TaskStatus } from "@/models/Mirror";

export const activeMirrorStatuses = [
  TaskStatus.Downloading,
  TaskStatus.Uploading,
  TaskStatus.Extracting,
  TaskStatus.Archiving,
  TaskStatus.Queued,
];

export const terminalMirrorStatuses = [
  TaskStatus.Completed,
  TaskStatus.Failed,
  TaskStatus.Cancelled,
];

export const formatStatus = (status?: TaskStatus | string) => {
  switch (status) {
    case TaskStatus.Queued:
      return "Waiting";
    case TaskStatus.Downloading:
      return "Downloading";
    case TaskStatus.Uploading:
      return "Saving to Drive";
    case TaskStatus.Extracting:
      return "Extracting files";
    case TaskStatus.Archiving:
      return "Compressing";
    case TaskStatus.Completed:
      return "Done";
    case TaskStatus.Failed:
      return "Failed";
    case TaskStatus.Cancelled:
      return "Cancelled";
    default:
      return "Waiting";
  }
};

export const getStatusBadgeClass = (status?: TaskStatus | string) => {
  switch (status) {
    case TaskStatus.Completed:
      return "bg-success-muted text-success";
    case TaskStatus.Downloading:
      return "bg-primary/15 text-primary";
    case TaskStatus.Uploading:
      return "bg-info-muted text-info";
    case TaskStatus.Archiving:
    case TaskStatus.Extracting:
      return "bg-warning-muted text-warning";
    case TaskStatus.Failed:
      return "bg-error-muted text-error";
    case TaskStatus.Cancelled:
    case TaskStatus.Queued:
    default:
      return "bg-surface-3 text-text-tertiary";
  }
};

export const getStatusTextClass = (status?: TaskStatus | string) => {
  switch (status) {
    case TaskStatus.Completed:
      return "text-success";
    case TaskStatus.Downloading:
      return "text-primary";
    case TaskStatus.Uploading:
      return "text-info";
    case TaskStatus.Archiving:
    case TaskStatus.Extracting:
      return "text-warning";
    case TaskStatus.Failed:
      return "text-error";
    default:
      return "text-text-tertiary";
  }
};

export const getProgressPercent = (mirror?: Mirror | null) => {
  if (!mirror) return 0;
  if (mirror.status === TaskStatus.Completed) return 100;
  return Math.max(0, Math.min(100, mirror.progress_percentage * 100));
};

export const isActiveMirror = (status?: TaskStatus | string) =>
  !!status && activeMirrorStatuses.includes(status as TaskStatus);
