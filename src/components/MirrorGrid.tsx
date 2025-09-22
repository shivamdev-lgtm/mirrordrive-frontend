import {
  GetMirrorsOrderByField,
  useGetUserMirrors,
} from "@/api/useGetUserMirrors";
import { MirrorCard } from "./MirrorCard";
import { CircularSpinner } from "./ui/circular-progress";
import { useAuth0 } from "@auth0/auth0-react";
import { TaskStatus } from "@/models/Mirror";
import { Link } from "react-router-dom";

export const MirrorGrid = ({
  caption = "Your Mirrors",
  status = [],
  visibleIfEmpty = false,
}: {
  caption?: string;
  status?: TaskStatus[];
  visibleIfEmpty?: boolean;
  autoRefresh?: boolean;
}) => {
  const { isAuthenticated } = useAuth0();
  const { isLoading, isSuccess, data } = useGetUserMirrors(
    {
      status,
      page: 1,
      limit: 6,
      order_by: GetMirrorsOrderByField.CreatedAt,
      order: "desc",
    },
    {
      enabled: isAuthenticated,
    }
  );

  if (isSuccess && data.data.mirrors.length === 0 && !visibleIfEmpty) {
    return;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">{caption}</h2>
        {isSuccess && (
          <div className="text-sm text-muted-foreground">
            <Link to="/mirrors" className="hover:underline">
              {data?.data.total_count} total mirrors
            </Link>
          </div>
        )}
      </div>

      {isLoading && (
        <div className="w-full flex justify-center">
          <CircularSpinner size={50} strokeWidth={8} />{" "}
        </div>
      )}

      {data?.data.mirrors.length === 0 && isSuccess && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          Your mirrors will appear here once you enqueue them.
        </div>
      )}

      {!!data?.data.mirrors.length && isSuccess && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {data.data.mirrors.map((mirror) => (
            <MirrorCard key={mirror.task_id} mirror={mirror} />
          ))}
        </div>
      )}
    </div>
  );
};
