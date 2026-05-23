import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDownUp,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Search,
} from "lucide-react";
import {
  GetMirrorsOrderByField,
  useGetUserMirrors,
} from "@/api/useGetUserMirrors";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useDebounce } from "@/hooks/useDebounce";
import { humanFileSize, timeAgo } from "@/lib/utils";
import {
  activeMirrorStatuses,
  formatStatus,
  getProgressPercent,
  getStatusBadgeClass,
} from "@/lib/status";
import { Mirror, TaskStatus } from "@/models/Mirror";

type StatusFilter = "all" | "active" | "completed" | "failed";

const statusFilters: { label: string; value: StatusFilter; statuses?: TaskStatus[] }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active", statuses: activeMirrorStatuses },
  { label: "Completed", value: "completed", statuses: [TaskStatus.Completed] },
  { label: "Failed", value: "failed", statuses: [TaskStatus.Failed] },
];

const sortOptions = [
  { label: "Newest", field: GetMirrorsOrderByField.CreatedAt, order: "desc" as const },
  { label: "Oldest", field: GetMirrorsOrderByField.CreatedAt, order: "asc" as const },
  { label: "Name", field: GetMirrorsOrderByField.Name, order: "asc" as const },
  { label: "Size", field: GetMirrorsOrderByField.Size, order: "desc" as const },
  { label: "Status", field: GetMirrorsOrderByField.Status, order: "asc" as const },
];

const EmptyState = () => (
  <Card className="flex min-h-64 flex-col items-center justify-center gap-3 p-8 text-center">
    <Search className="h-8 w-8 text-text-tertiary" />
    <div>
      <p className="font-medium text-foreground">No downloads found</p>
      <p className="text-sm text-text-secondary">Try another search or status filter.</p>
    </div>
  </Card>
);

const MobileMirrorCardSkeleton = () => (
  <Card className="p-4">
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 flex-1">
        <Skeleton className="h-5 w-4/5" />
        <div className="mt-3 flex gap-2">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
      <Skeleton className="h-7 w-24 rounded-full" />
    </div>
    <Skeleton className="mt-5 h-2 w-full rounded-full" />
    <Skeleton className="mt-3 h-3 w-12" />
    <div className="mt-5 flex gap-2">
      <Skeleton className="h-9 flex-1 rounded-md" />
      <Skeleton className="h-9 w-9 rounded-md" />
    </div>
  </Card>
);

const MirrorsTableSkeleton = ({ rows }: { rows: number }) => (
  <Card className="hidden overflow-hidden p-0 md:block">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Progress</TableHead>
          <TableHead>Size</TableHead>
          <TableHead>Created</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: rows }, (_, item) => (
          <TableRow key={item}>
            <TableCell className="max-w-[360px]">
              <Skeleton className="h-5 w-4/5" />
            </TableCell>
            <TableCell>
              <Skeleton className="h-7 w-24 rounded-full" />
            </TableCell>
            <TableCell className="w-44">
              <Skeleton className="h-2 w-full rounded-full" />
              <Skeleton className="mt-3 h-3 w-12" />
            </TableCell>
            <TableCell>
              <Skeleton className="h-4 w-20" />
            </TableCell>
            <TableCell>
              <Skeleton className="h-4 w-24" />
            </TableCell>
            <TableCell>
              <div className="flex justify-end gap-2">
                <Skeleton className="h-9 w-9 rounded-md" />
                <Skeleton className="h-9 w-9 rounded-md" />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </Card>
);

const MirrorsLoadingState = ({ rows }: { rows: number }) => (
  <>
    <MirrorsTableSkeleton rows={rows} />
    <div className="grid gap-3 md:hidden">
      {Array.from({ length: Math.min(rows, 4) }, (_, item) => (
        <MobileMirrorCardSkeleton key={item} />
      ))}
    </div>
    <Card className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-16" />
      </div>
      <div className="flex items-center gap-2">
        <Skeleton className="h-10 w-24 rounded-md" />
        <Skeleton className="h-10 w-10 rounded-md" />
        <Skeleton className="h-10 w-10 rounded-md" />
      </div>
    </Card>
  </>
);

const MobileMirrorCard = ({
  mirror,
  onCopy,
}: {
  mirror: Mirror;
  onCopy: (url?: string) => void;
}) => {
  const progress = getProgressPercent(mirror);
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            to={`/mirrors/${mirror.task_id}`}
            className="block truncate font-semibold text-foreground"
            title={mirror.name}
          >
            {mirror.name || "Untitled download"}
          </Link>
          <div className="mt-1 flex flex-wrap gap-2 text-xs text-text-secondary">
            <span className="font-mono">{humanFileSize(mirror.size_bytes)}</span>
            <span>{timeAgo(mirror.created_at_utc)}</span>
          </div>
        </div>
        <Badge className={getStatusBadgeClass(mirror.status)}>
          {formatStatus(mirror.status)}
        </Badge>
      </div>

      {mirror.status !== TaskStatus.Completed && mirror.status !== TaskStatus.Failed && (
        <div className="mt-4 space-y-2">
          <Progress value={progress} />
          <p className="font-mono text-xs tabular text-text-secondary">
            {progress.toFixed(1)}%
          </p>
        </div>
      )}

      <div className="mt-4 flex gap-2">
        <Button asChild variant="secondary" size="sm" className="flex-1">
          <Link to={`/mirrors/${mirror.task_id}`}>Details</Link>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onCopy(mirror.upload_url)}
          disabled={!mirror.upload_url}
          aria-label="Copy Drive link"
        >
          <Copy className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
};

export const Mirrors = () => {
  const { toast } = useToast();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 500);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortOption, setSortOption] = useState("Newest");

  const selectedFilter = statusFilters.find((item) => item.value === statusFilter);
  const selectedSort = sortOptions.find((item) => item.label === sortOption) ?? sortOptions[0];

  const {
    data: mirrors,
    isLoading,
    isError,
  } = useGetUserMirrors(
    {
      limit: itemsPerPage,
      page: currentPage,
      status: selectedFilter?.statuses,
      order_by: selectedSort.field,
      order: selectedSort.order,
      s:
        debouncedSearchQuery.trim() === "" || debouncedSearchQuery.length < 3
          ? undefined
          : debouncedSearchQuery.trim(),
    },
    {
      refetchInterval: 5000,
      refetchIntervalInBackground: true,
    }
  );

  const totalPages = mirrors?.data.total_pages || 1;

  const handleCopyShareLink = async (shareUrl?: string) => {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
    toast({
      title: "Link copied",
      description: "Link copied to clipboard.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
          Downloads
        </h1>
        <p className="text-text-secondary">
          Find and manage all your downloads.
        </p>
      </div>

      <Card className="p-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="relative w-full xl:max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
            <Input
              value={searchQuery}
              onChange={(event) => {
                setCurrentPage(1);
                setSearchQuery(event.target.value);
              }}
              placeholder="Search downloads..."
              className="pl-9"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
              {statusFilters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => {
                    setCurrentPage(1);
                    setStatusFilter(filter.value);
                  }}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition-smooth ${
                    statusFilter === filter.value
                      ? "bg-primary/15 text-primary"
                      : "bg-surface-3 text-text-secondary hover:text-foreground"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <Select value={sortOption} onValueChange={setSortOption}>
              <SelectTrigger className="w-full sm:w-40">
                <ArrowDownUp className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.label} value={option.label}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {isLoading && (
        <MirrorsLoadingState rows={Math.min(itemsPerPage, 8)} />
      )}

      {isError && (
        <Card className="border-error/30 bg-error-muted p-6 text-error">
          Couldn't load your downloads. Please try again.
        </Card>
      )}

      {!isLoading && !isError && mirrors?.data.total_count === 0 && <EmptyState />}

      {!isLoading && !isError && !!mirrors?.data.mirrors.length && (
        <>
          <Card className="hidden overflow-hidden p-0 md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mirrors.data.mirrors.map((mirror) => {
                  const progress = getProgressPercent(mirror);
                  return (
                    <TableRow key={mirror.task_id}>
                      <TableCell className="max-w-[360px]">
                        <Link
                          to={`/mirrors/${mirror.task_id}`}
                          className="block truncate font-medium text-foreground hover:text-primary"
                          title={mirror.name}
                        >
                          {mirror.name || "Untitled download"}
                        </Link>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusBadgeClass(mirror.status)}>
                          {formatStatus(mirror.status)}
                        </Badge>
                      </TableCell>
                      <TableCell className="w-44">
                        <div className="space-y-2">
                          <Progress value={progress} />
                          <span className="font-mono text-xs tabular text-text-secondary">
                            {progress.toFixed(1)}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm tabular text-text-secondary">
                        {humanFileSize(mirror.size_bytes)}
                      </TableCell>
                      <TableCell className="text-text-secondary">
                        {timeAgo(mirror.created_at_utc)}
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end gap-1">
                          <Button asChild variant="ghost" size="icon">
                            <Link to={`/mirrors/${mirror.task_id}`} aria-label="View details">
                              <ExternalLink className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleCopyShareLink(mirror.upload_url)}
                            disabled={!mirror.upload_url}
                            aria-label="Copy Drive link"
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>

          <div className="grid gap-3 md:hidden">
            {mirrors.data.mirrors.map((mirror) => (
              <MobileMirrorCard
                key={mirror.task_id}
                mirror={mirror}
                onCopy={handleCopyShareLink}
              />
            ))}
          </div>

          <Card className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <span>Page {currentPage} of {totalPages}</span>
              <span>•</span>
              <span>{mirrors.data.total_count} downloads</span>
            </div>

            <div className="flex items-center gap-2">
              <Select
                value={itemsPerPage.toString()}
                onValueChange={(value) => {
                  setItemsPerPage(Number(value));
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="secondary"
                size="icon"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={currentPage === 1}
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                disabled={currentPage === totalPages}
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        </>
      )}
    </div>
  );
};
