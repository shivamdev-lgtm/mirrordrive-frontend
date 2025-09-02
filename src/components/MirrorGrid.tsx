import { useGetUserMirrors } from "@/api/useGetUserMirrors";
import { MirrorCard } from "./MirrorCard";
import { CircularSpinner } from "./ui/circular-progress";
import { useAuth0 } from "@auth0/auth0-react";
import { TaskStatus } from "@/models/Mirror";

export const MirrorGrid = ({
  caption = "Your Mirrors",
  filters = [],
  visibleIfEmpty = false,
}: {
  caption?: string;
  filters?: TaskStatus[];
  visibleIfEmpty?: boolean;
}) => {
  const { isAuthenticated } = useAuth0();
  const { isLoading, isSuccess, data } = useGetUserMirrors(
    {
      enabled: isAuthenticated,
      refetchInterval: 10 * 1000, // Refetch every 10 seconds
    },
    filters
  );

  if (isSuccess && data.mirrors.length === 0 && !visibleIfEmpty) {
    return;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">{caption}</h2>
        {isSuccess && (
          <div className="text-sm text-muted-foreground">
            {data?.mirrors.length} total mirrors
          </div>
        )}
      </div>

      {isLoading && (
        <div className="w-full flex justify-center">
          <CircularSpinner size={50} strokeWidth={8} />{" "}
        </div>
      )}

      {data?.mirrors.length === 0 && isSuccess && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          Your mirrors will appear here once you enqueue them.
        </div>
      )}

      {!!data?.mirrors.length && isSuccess && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {data?.mirrors.map((mirror) => (
            <MirrorCard key={mirror.task_id} {...mirror} />
          ))}
        </div>
      )}
    </div>
  );
};
