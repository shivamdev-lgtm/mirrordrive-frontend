import { Activity, CheckCircle, Database } from "lucide-react";
import {
  GetMirrorsOrderByField,
  useGetUserMirrors,
} from "@/api/useGetUserMirrors";
import { MirrorForm } from "@/components/MirrorForm";
import { MirrorGrid } from "@/components/MirrorGrid";
import { Card } from "@/components/ui/card";
import { TaskStatus } from "@/models/Mirror";
import { activeMirrorStatuses } from "@/lib/status";

const StatCard = ({
  label,
  value,
  detail,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  detail: string;
  icon: typeof Activity;
}) => (
  <Card className="p-5">
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm text-text-secondary">{label}</p>
        <p className="mt-2 text-3xl font-semibold tabular">{value}</p>
        <p className="mt-1 text-xs text-text-tertiary">{detail}</p>
      </div>
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
        <Icon className="h-5 w-5" />
      </div>
    </div>
  </Card>
);

export const Dashboard = () => {
  const activeMirrors = useGetUserMirrors({
    status: activeMirrorStatuses,
    page: 1,
    limit: 1,
    order_by: GetMirrorsOrderByField.CreatedAt,
    order: "desc",
  });

  const completedMirrors = useGetUserMirrors({
    status: [TaskStatus.Completed],
    page: 1,
    limit: 1,
    order_by: GetMirrorsOrderByField.CreatedAt,
    order: "desc",
  });

  const recentMirrors = useGetUserMirrors({
    page: 1,
    limit: 1,
    order_by: GetMirrorsOrderByField.CreatedAt,
    order: "desc",
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
          Dashboard
        </h1>
        <p className="text-text-secondary">
          Monitor active jobs, review recent output, and start a new mirror.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="Active mirrors"
          value={activeMirrors.data?.data.total_count ?? "—"}
          detail="Queued, downloading, processing"
          icon={Activity}
        />
        <StatCard
          label="Completed"
          value={completedMirrors.data?.data.total_count ?? "—"}
          detail="Ready in Google Drive"
          icon={CheckCircle}
        />
        <StatCard
          label="Total jobs"
          value={recentMirrors.data?.data.total_count ?? "—"}
          detail="Full mirror history"
          icon={Database}
        />
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <div className="space-y-8">
          <MirrorGrid caption="Active mirrors" status={activeMirrorStatuses} />
          <MirrorGrid
            caption="Recent mirrors"
            status={[TaskStatus.Completed, TaskStatus.Failed, TaskStatus.Cancelled]}
            visibleIfEmpty
          />
        </div>

        <div className="xl:sticky xl:top-24">
          <MirrorForm />
        </div>
      </div>
    </div>
  );
};
