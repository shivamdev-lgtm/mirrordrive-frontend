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
import { Mirror, TaskStatus } from "@/models/Mirror";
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
  if (mirror.status === TaskStatus.Queued) return "Waiting for worker";
  if (mirror.status === TaskStatus.Completed) return "Drive handoff complete";
  if (mirror.speed <= 0) return "Progress is syncing";

  const speed = `${humanFileSize(mirror.speed, true)}/s`;
  return mirror.readable_eta === "N/A"
    ? speed
    : `${speed} - ${mirror.readable_eta}`;
};

const getMirrorSource = (mirror: Mirror) => {
  if (mirror.url?.startsWith("magnet:")) return "Magnet";
  if (mirror.post_download_task !== "none") {
    return `${formatStatus(mirror.post_download_task)} enabled`;
  }
  return mirror.upload_url ? "Drive delivery" : "Remote source";
};

const handoffItems = [
  { label: "Destination", value: "Google Drive", icon: Cloud },
  { label: "Workspace", value: "Private user scope", icon: ShieldCheck },
  { label: "Final link", value: "Ready on completion", icon: Link2 },
];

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
              Live workspace pipeline
            </Badge>
            <h2 className="text-xl font-semibold">Transfer command center</h2>
            <p className="max-w-2xl text-sm text-text-secondary">
              The same console preview from the home page, now backed by your
              current mirror queue.
            </p>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <DatabaseZap className="h-5 w-5" />
          </div>
        </div>

        <div className="space-y-3">
          {isLoading &&
            [0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-28 animate-pulse rounded-2xl border border-border-subtle bg-surface-2"
              />
            ))}

          {!isLoading && visibleMirrors.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border-default bg-surface-2 p-5">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-surface-3 text-text-secondary">
                <Clock3 className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">Queue is idle</h3>
              <p className="mt-2 text-sm text-text-secondary">
                Start a mirror and it will appear here with live status, speed,
                ETA, and delivery progress.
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
                          {mirror.name || "Untitled mirror"}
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
          Queue updates stream into your dashboard as workers progress.
        </div>
        <Button asChild size="sm" variant="secondary">
          <Link to="/mirrors">View all mirrors</Link>
        </Button>
      </div>
    </section>
  );
};
