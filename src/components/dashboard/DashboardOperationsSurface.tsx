import {
  AlertTriangle,
  CheckCircle,
  Cloud,
  ExternalLink,
  Gauge,
  HardDrive,
  RotateCcw,
  UploadCloud,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Mirror, TaskStatus } from "@/models/Mirror";
import { cn, humanFileSize, timeAgo } from "@/lib/utils";
import {
  formatStatus,
  getProgressPercent,
  getStatusBadgeClass,
} from "@/lib/status";

type ConsoleStat = {
  label: string;
  value: string;
  icon: LucideIcon;
  tone: string;
};

const formatMetricCount = (value?: number) =>
  typeof value === "number" ? value.toLocaleString() : "-";

const formatThroughput = (bytesPerSecond: number) =>
  bytesPerSecond > 0 ? `${humanFileSize(bytesPerSecond, true)}/s` : "-";

const getDeliveryText = (mirror: Mirror) => {
  if (mirror.status === TaskStatus.Completed && mirror.upload_url) {
    return "Google Drive link ready";
  }
  if (mirror.status === TaskStatus.Uploading) return "Saving to Google Drive";
  if (mirror.status === TaskStatus.Failed) return "Needs attention";
  if (mirror.status === TaskStatus.Cancelled) return "Cancelled";
  return "Google Drive pending";
};

const getTerminalIcon = (status: TaskStatus) => {
  if (status === TaskStatus.Completed) return CheckCircle;
  if (status === TaskStatus.Failed) return AlertTriangle;
  return RotateCcw;
};

const OperationsRowSkeleton = () => (
  <div className="p-5">
    <div className="rounded-2xl border border-border-subtle bg-surface-1 p-4">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <Skeleton className="h-5 w-3/5" />
          <Skeleton className="mt-3 h-4 w-44" />
        </div>
        <Skeleton className="h-7 w-24 rounded-full" />
      </div>
      <Skeleton className="h-2 w-full rounded-full" />
      <div className="mt-3 flex justify-between">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-3 w-10" />
      </div>
    </div>
  </div>
);

const DeliveryRowSkeleton = () => (
  <div className="flex items-start justify-between gap-3 rounded-xl border border-border-subtle bg-surface-1 p-3">
    <div className="flex min-w-0 flex-1 gap-2">
      <Skeleton className="mt-0.5 h-4 w-4 rounded-full" />
      <div className="min-w-0 flex-1">
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="mt-3 h-3 w-32" />
      </div>
    </div>
    <div className="flex shrink-0 items-center gap-2">
      <Skeleton className="h-7 w-24 rounded-full" />
      <Skeleton className="h-7 w-7 rounded-md" />
    </div>
  </div>
);

export const DashboardOperationsSurface = ({
  activeCount,
  completedCount,
  reviewCount,
  activeMirrors,
  completedMirrors,
  recentMirrors,
  deliveryMirrors,
  isLoading,
}: {
  activeCount?: number;
  completedCount?: number;
  reviewCount?: number;
  activeMirrors: Mirror[];
  completedMirrors: Mirror[];
  recentMirrors: Mirror[];
  deliveryMirrors: Mirror[];
  isLoading: boolean;
}) => {
  const throughput = activeMirrors.reduce((sum, mirror) => sum + mirror.speed, 0);
  const deliveredBytes = completedMirrors.reduce(
    (sum, mirror) => sum + mirror.size_bytes,
    0
  );
  const visibleRows = recentMirrors.slice(0, 5);
  const deliveryRows = deliveryMirrors.slice(0, 8);
  const deliveredValue =
    deliveredBytes > 0 ? humanFileSize(deliveredBytes) : formatMetricCount(completedCount);

  const stats: ConsoleStat[] = [
    {
      label: "Active downloads",
      value: formatMetricCount(activeCount),
      icon: Gauge,
      tone: "text-primary",
    },
    {
      label: "Throughput",
      value: formatThroughput(throughput),
      icon: UploadCloud,
      tone: "text-info",
    },
    {
      label: deliveredBytes > 0 ? "Delivered size" : "Completed",
      value: deliveredValue,
      icon: HardDrive,
      tone: "text-success",
    },
    {
      label: "Needs attention",
      value: formatMetricCount(reviewCount),
      icon: AlertTriangle,
      tone: "text-warning",
    },
  ];

  return (
    <section className="overflow-hidden rounded-3xl border border-border-subtle bg-surface-2 shadow-soft">
      <div className="border-b border-border-subtle bg-surface-3/60 p-4">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border-subtle bg-surface-2 p-4"
            >
              <stat.icon className={cn("mb-4 h-5 w-5", stat.tone)} />
              {isLoading ? (
                <Skeleton className="mb-2 h-8 w-24" />
              ) : (
                <p className="text-2xl font-semibold tabular">{stat.value}</p>
              )}
              <p className="text-sm text-text-secondary">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-0 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="divide-y divide-border-subtle">
          {isLoading &&
            [0, 1, 2, 3, 4].map((item) => (
              <OperationsRowSkeleton key={item} />
            ))}

          {!isLoading && visibleRows.length === 0 && (
            <div className="p-5">
              <div className="rounded-2xl border border-dashed border-border-default bg-surface-1 p-5">
                <h3 className="font-semibold">No download activity yet</h3>
              <p className="mt-2 text-sm text-text-secondary">
                  Recent downloads will appear here with clear status, progress,
                  and Google Drive links.
              </p>
              </div>
            </div>
          )}

          {!isLoading &&
            visibleRows.map((mirror) => {
              const progress = getProgressPercent(mirror);

              return (
                <Link
                  key={mirror.task_id}
                  to={`/mirrors/${mirror.task_id}`}
                  className="block p-5 transition-smooth hover:bg-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="truncate font-semibold">
                        {mirror.name || "Untitled download"}
                      </p>
                      <p className="text-sm text-text-secondary">
                        {getDeliveryText(mirror)}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "w-fit rounded-full px-3 py-1 text-xs font-medium",
                        getStatusBadgeClass(mirror.status)
                      )}
                    >
                      {formatStatus(mirror.status)}
                    </span>
                  </div>
                  <Progress value={progress} />
                  <div className="mt-2 flex justify-between text-xs text-text-secondary">
                    <span>{humanFileSize(mirror.completed_length_bytes)} downloaded</span>
                    <span className="font-mono tabular">
                      {progress.toFixed(0)}%
                    </span>
                  </div>
                </Link>
              );
            })}
        </div>

        <div className="border-t border-border-subtle bg-surface-1 p-5 xl:border-l xl:border-t-0">
          <div className="rounded-2xl border border-border-subtle bg-surface-2 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Cloud className="mb-5 h-6 w-6 text-primary" />
                <h3 className="text-lg font-semibold">Google Drive uploads</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Newest completed and attention-needed downloads stay here,
                  with Drive links surfaced as soon as they are ready.
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-surface-3 px-2.5 py-1 text-xs font-medium text-text-secondary">
                Latest 8
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {isLoading &&
                [0, 1, 2, 3].map((item) => (
                  <DeliveryRowSkeleton key={item} />
                ))}

              {!isLoading && deliveryRows.map((mirror) => {
                const Icon = getTerminalIcon(mirror.status);

                return (
                  <div
                    key={mirror.task_id}
                    className="flex min-w-0 items-start justify-between gap-3 rounded-xl border border-border-subtle bg-surface-1 p-3 transition-smooth hover:border-border-default hover:bg-surface-3"
                  >
                    <Link
                      to={`/mirrors/${mirror.task_id}`}
                      className="flex min-w-0 flex-1 gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Icon
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          mirror.status === TaskStatus.Completed
                            ? "text-success"
                            : mirror.status === TaskStatus.Failed
                              ? "text-error"
                              : "text-text-tertiary"
                        )}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {mirror.name || "Untitled download"}
                        </p>
                        <p className="mt-1 text-xs text-text-secondary">
                          {humanFileSize(mirror.size_bytes)} - {timeAgo(mirror.updated_at_utc)}
                        </p>
                      </div>
                    </Link>

                    <div className="flex shrink-0 items-center gap-2">
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-1 text-xs font-medium",
                          getStatusBadgeClass(mirror.status)
                        )}
                      >
                        {formatStatus(mirror.status)}
                      </span>
                      {mirror.upload_url ? (
                        <a
                          href={mirror.upload_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md p-1 text-primary hover:bg-primary/10 hover:text-primary-glow"
                          aria-label={`Open Drive link for ${mirror.name}`}
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                );
              })}

              {!isLoading && deliveryRows.length === 0 && (
                <div className="rounded-xl border border-dashed border-border-default bg-surface-1 p-4">
                  <p className="text-sm text-text-secondary">
                    Files will appear here once upload completes or needs
                    attention.
                  </p>
                </div>
              )}
            </div>
            <Button asChild className="mt-5 w-full" variant="secondary">
              <Link to="/mirrors">Open download history</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
