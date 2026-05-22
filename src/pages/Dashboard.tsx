import {
  GetMirrorsOrderByField,
  useGetUserMirrors,
} from "@/api/useGetUserMirrors";
import { DashboardCommandCenter } from "@/components/dashboard/DashboardCommandCenter";
import { DashboardOperationsSurface } from "@/components/dashboard/DashboardOperationsSurface";
import { MirrorForm } from "@/components/MirrorForm";
import { TaskStatus } from "@/models/Mirror";
import { activeMirrorStatuses, terminalMirrorStatuses } from "@/lib/status";

const liveMirrorQueryOptions = {
  refetchInterval: 3000,
  refetchIntervalInBackground: true,
};

export const Dashboard = () => {
  const activeMirrors = useGetUserMirrors(
    {
      status: activeMirrorStatuses,
      page: 1,
      limit: 6,
      order_by: GetMirrorsOrderByField.CreatedAt,
      order: "desc",
    },
    liveMirrorQueryOptions
  );

  const completedMirrors = useGetUserMirrors(
    {
      status: [TaskStatus.Completed],
      page: 1,
      limit: 100,
      order_by: GetMirrorsOrderByField.UpdatedAt,
      order: "desc",
    },
    liveMirrorQueryOptions
  );

  const reviewMirrors = useGetUserMirrors(
    {
      status: [TaskStatus.Failed, TaskStatus.Cancelled],
      page: 1,
      limit: 1,
      order_by: GetMirrorsOrderByField.UpdatedAt,
      order: "desc",
    },
    liveMirrorQueryOptions
  );

  const recentMirrors = useGetUserMirrors(
    {
      page: 1,
      limit: 5,
      order_by: GetMirrorsOrderByField.CreatedAt,
      order: "desc",
    },
    liveMirrorQueryOptions
  );

  const deliveryMirrors = useGetUserMirrors(
    {
      status: terminalMirrorStatuses,
      page: 1,
      limit: 8,
      order_by: GetMirrorsOrderByField.UpdatedAt,
      order: "desc",
    },
    liveMirrorQueryOptions
  );

  const isConsoleLoading =
    activeMirrors.isLoading ||
    completedMirrors.isLoading ||
    recentMirrors.isLoading ||
    deliveryMirrors.isLoading;

  const activeRows = activeMirrors.data?.data.mirrors ?? [];
  const completedRows = completedMirrors.data?.data.mirrors ?? [];
  const recentRows = recentMirrors.data?.data.mirrors ?? [];
  const deliveryRows = deliveryMirrors.data?.data.mirrors ?? [];

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px] xl:items-start">
        <div className="space-y-6">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold text-primary">
              Workspace dashboard
            </p>
            <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
              Transfer operations
            </h1>
            <p className="max-w-3xl text-text-secondary">
              The authenticated dashboard now mirrors the enterprise console
              shown on the home page, using your real mirror queue and delivery
              state where the API exposes it.
            </p>
          </div>

          <DashboardCommandCenter
            activeMirrors={activeRows}
            isLoading={activeMirrors.isLoading}
          />
        </div>

        <div className="xl:sticky xl:top-24">
          <MirrorForm />
        </div>
      </div>

      <DashboardOperationsSurface
        activeCount={activeMirrors.data?.data.total_count}
        completedCount={completedMirrors.data?.data.total_count}
        reviewCount={reviewMirrors.data?.data.total_count}
        activeMirrors={activeRows}
        completedMirrors={completedRows}
        recentMirrors={recentRows}
        deliveryMirrors={deliveryRows}
        isLoading={isConsoleLoading}
      />
    </div>
  );
};
