import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import {
  GetMirrorsOrderByField,
  useGetUserMirrors,
} from "@/api/useGetUserMirrors";
import { MirrorCard } from "./MirrorCard";
import { TaskStatus } from "@/models/Mirror";
import { Card } from "@/components/ui/card";

const MirrorSkeleton = () => (
  <Card className="h-40 animate-pulse bg-surface-2" />
);

export const MirrorGrid = ({
  caption = "Your Mirrors",
  status = [],
  visibleIfEmpty = false,
  autoRefresh = true,
}: {
  caption?: string;
  status?: TaskStatus[];
  visibleIfEmpty?: boolean;
  autoRefresh?: boolean;
}) => {
  const { isLoading, isSuccess, data } = useGetUserMirrors(
    {
      status,
      page: 1,
      limit: 6,
      order_by: GetMirrorsOrderByField.CreatedAt,
      order: "desc",
    },
    {
      refetchInterval: autoRefresh ? 5000 : false,
      refetchIntervalInBackground: true,
    }
  );

  if (isSuccess && data.data.mirrors.length === 0 && !visibleIfEmpty) {
    return null;
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-foreground">{caption}</h2>
        {isSuccess && data.data.total_count > 0 && (
          <Link
            to="/mirrors"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-glow"
          >
            {data.data.total_count} total
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <MirrorSkeleton />
          <MirrorSkeleton />
          <MirrorSkeleton />
        </div>
      )}

      {data?.data.mirrors.length === 0 && isSuccess && (
        <Card className="flex min-h-40 flex-col items-center justify-center gap-3 p-6 text-center">
          <Search className="h-8 w-8 text-text-tertiary" />
          <div>
            <p className="font-medium text-foreground">No mirrors yet</p>
            <p className="text-sm text-text-secondary">
              New mirror jobs will appear here as soon as they are created.
            </p>
          </div>
        </Card>
      )}

      {!!data?.data.mirrors.length && isSuccess && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data.data.mirrors.map((mirror) => (
            <MirrorCard key={mirror.task_id} mirror={mirror} />
          ))}
        </div>
      )}
    </section>
  );
};
