import {
  Archive,
  CheckCircle,
  Clock3,
  Cloud,
  DatabaseZap,
  Download,
  Link2,
  ShieldCheck,
  UploadCloud,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Mirror, PostDownloadTask, TaskStatus } from "@/models/Mirror";
import { cn, humanFileSize, timeAgo } from "@/lib/utils";
import {
  formatStatus,
  getProgressPercent,
  getStatusBadgeClass,
} from "@/lib/status";

const getStatusIcon = (status: TaskStatus): LucideIcon => {
  switch (status) {
    case TaskStatus.Uploading:
      return UploadCloud;
    case TaskStatus.Extracting:
    case TaskStatus.Archiving:
      return Archive;
    case TaskStatus.Completed:
      return CheckCircle;
    case TaskStatus.Queued:
      return Clock3;
    case TaskStatus.Downloading:
    default:
      return Download;
  }
};

const getStatusTone = (status: TaskStatus) => {
  switch (status) {
    case TaskStatus.Uploading:
      return "text-info";
    case TaskStatus.Extracting:
    case TaskStatus.Archiving:
      return "text-warning";
    case TaskStatus.Completed:
      return "text-success";
    case TaskStatus.Downloading:
      return "text-primary";
    default:
      return "text-text-tertiary";
  }
};

const getMirrorMeta = (mirror: Mirror) => {
  if (mirror.status === TaskStatus.Queued) return "Waiting to start";
  if (mirror.status === TaskStatus.Completed) return "Saved to Google Drive";
  if (mirror.speed <= 0) return "Starting...";

  const speed = `${humanFileSize(mirror.speed, true)}/s`;
  return mirror.readable_eta === "N/A"
    ? speed
    : `${speed} - ${mirror.readable_eta}`;
};

const getMirrorSource = (mirror: Mirror) => {
  if (mirror.url?.startsWith("magnet:")) return "Magnet";
  if (mirror.post_download_task === PostDownloadTask.Extract) {
    return "Extract files after download";
  }
  if (mirror.post_download_task === PostDownloadTask.Archive) {
    return "Compress after download";
  }
  return mirror.upload_url ? "Uploading to Drive" : "Direct link";
};

const handoffItems = [
  { label: "Destination", value: "Google Drive", icon: Cloud },
  { label: "Privacy", value: "Only you can see your files", icon: ShieldCheck },
  { label: "Final link", value: "Ready on completion", icon: Link2 },
];

const CommandCenterMirrorSkeleton = () => (
  <div className="rounded-2xl border border-border-subtle bg-surface-2 p-4">
    <div className="mb-4 flex items-start gap-3">
      <Skeleton className="h-9 w-9 rounded-lg" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3">
          <Skeleton className="h-5 w-3/5" />
          <Skeleton className="h-7 w-24 rounded-full" />
        </div>
        <Skeleton className="mt-3 h-3 w-40" />
      </div>
    </div>
    <Skeleton className="h-2 w-full rounded-full" />
    <div className="mt-3 flex items-center justify-between gap-3">
      <Skeleton className="h-3 w-36" />
      <Skeleton className="h-3 w-10" />
    </div>
  </div>
);

export const DashboardCommandCenter = ({
  activeMirrors,
  isLoading,
}: {
  activeMirrors: Mirror[];
  isLoading: boolean;
}) => {
  const visibleMirrors = activeMirrors.slice(0, 3);

  return (
    <section className="relative overflow-hidden rounded-3xl border border-border-subtle bg-surface-2/90 p-4 shadow-soft enterprise-ring">
      <div className="absolute inset-0 bg-dot-pattern opacity-25 masked-fade" />
      <div className="relative rounded-2xl border border-border-subtle bg-surface-1/90 p-4">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Badge className="mb-3 bg-primary/15 text-primary">
              Active downloads
            </Badge>
            <h2 className="text-xl font-semibold">Downloads</h2>
            <p className="max-w-2xl text-sm text-text-secondary">
              Your active downloads with live progress.
            </p>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <DatabaseZap className="h-5 w-5" />
          </div>
        </div>

        <div className="space-y-3">
          {isLoading &&
            [0, 1, 2].map((item) => (
              <CommandCenterMirrorSkeleton key={item} />
            ))}

          {!isLoading && visibleMirrors.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border-default bg-surface-2 p-5">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-surface-3 text-text-secondary">
                <Clock3 className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">No active downloads</h3>
              <p className="mt-2 text-sm text-text-secondary">
                Start a download and track it here in real time.
              </p>
            </div>
          )}

          {!isLoading &&
            visibleMirrors.map((mirror) => {
              const Icon = getStatusIcon(mirror.status);
              const progress = getProgressPercent(mirror);

              return (
                <Link
                  key={mirror.task_id}
                  to={`/mirrors/${mirror.task_id}`}
                  className="block rounded-2xl border border-border-subtle bg-surface-2 p-4 transition-smooth hover:border-border-default hover:bg-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="mb-3 flex items-start gap-3">
                    <div
                      className={cn(
                        "rounded-lg bg-surface-3 p-2",
                        getStatusTone(mirror.status)
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <p className="truncate text-sm font-semibold">
                          {mirror.name || "Untitled download"}
                        </p>
                        <span
                          className={cn(
                            "shrink-0 rounded-full px-2.5 py-1 text-xs font-medium",
                            getStatusBadgeClass(mirror.status)
                          )}
                        >
                          {formatStatus(mirror.status)}
                        </span>
                      </div>
                      <p className="text-xs text-text-tertiary">
                        {getMirrorSource(mirror)} - {timeAgo(mirror.created_at_utc)}
                      </p>
                    </div>
                  </div>
                  <Progress value={progress} />
                  <div className="mt-2 flex items-center justify-between gap-3 text-xs text-text-secondary">
                    <span className="truncate">{getMirrorMeta(mirror)}</span>
                    <span className="font-mono tabular">
                      {progress.toFixed(0)}%
                    </span>
                  </div>
                </Link>
              );
            })}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {handoffItems.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-border-subtle bg-surface-2 p-3"
            >
              <item.icon className="mb-3 h-4 w-4 text-primary" />
              <p className="text-xs text-text-tertiary">{item.label}</p>
              <p className="mt-1 text-sm font-semibold leading-5">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mt-3 flex flex-col gap-3 rounded-2xl border border-border-subtle bg-surface-1/90 px-4 py-3 text-sm text-text-secondary sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <CheckCircle className="h-4 w-4 text-success" />
          Progress updates in real time.
        </div>
        <Button asChild size="sm" variant="secondary">
          <Link to="/mirrors">View all downloads</Link>
        </Button>
      </div>
    </section>
  );
};
