import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ExternalLink,
  Eye,
  Copy,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
  Loader2,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  GetMirrorsOrderByField,
  useGetUserMirrors,
} from "@/api/useGetUserMirrors";
import { TaskStatus } from "@/models/Mirror";
import { humanFileSize, timeAgo } from "@/lib/utils";
import { useDebounce } from "@/hooks/useDebounce";

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "text-green-600 bg-green-50 border-green-200";
    case "downloading":
      return "text-blue-600 bg-blue-50 border-blue-200";
    case "queued":
      return "text-yellow-600 bg-yellow-50 border-yellow-200";
    case "failed":
      return "text-red-600 bg-red-50 border-red-200";
    default:
      return "text-gray-600 bg-gray-50 border-gray-200";
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "video":
      return "text-purple-600 bg-purple-50 border-purple-200";
    case "audio":
      return "text-orange-600 bg-orange-50 border-orange-200";
    case "software":
      return "text-blue-600 bg-blue-50 border-blue-200";
    case "archive":
      return "text-green-600 bg-green-50 border-green-200";
    case "document":
      return "text-gray-600 bg-gray-50 border-gray-200";
    default:
      return "text-gray-600 bg-gray-50 border-gray-200";
  }
};

export const Mirrors = () => {
  const { toast } = useToast();

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Filter and search state
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 500);
  const [statusFilter, setStatusFilter] = useState<TaskStatus | null>(null);
  const [typeFilter, setTypeFilter] = useState("all");

  // Sort state
  const [sortField, setSortField] = useState<GetMirrorsOrderByField | null>(
    null
  );
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const navigate = useNavigate();

  const {
    data: filteredMirrors,
    isLoading: isLoadingMirrors,
    isError: isErrorMirrors,
  } = useGetUserMirrors({
    limit: itemsPerPage,
    page: currentPage,
    status: statusFilter === null ? undefined : [statusFilter],
    order_by: sortField || undefined,
    order: sortDirection,
    s:
      debouncedSearchQuery.trim() === "" || debouncedSearchQuery.length < 3
        ? undefined
        : debouncedSearchQuery.trim(),
  });

  const totalPages = Math.ceil(
    (filteredMirrors?.data.total_count ?? 0) / itemsPerPage
  );

  const handleSort = (field: GetMirrorsOrderByField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const handleCopyShareLink = async (shareUrl: string) => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Link copied!",
        description: "Share link has been copied to clipboard.",
      });
    } catch {
      toast({
        title: "Failed to copy",
        description: "Could not copy link to clipboard.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-5"
        style={{ backgroundImage: `url('/src/assets/hero-bg.jpg')` }}
      />

      <div className="relative z-10">
        <Header />

        <main className="container mx-auto px-4 py-8 animate-fade-in">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(-1)}
            className="mb-6 rounded-lg bg-transparent max-w-fit hover:bg-secondary/50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="mb-8">
            {/* Back Button */}
            <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Your Mirrors
            </h1>
            <p className="text-muted-foreground text-lg">
              Manage and view all your file mirrors in one place
            </p>
          </div>

          <Card className="shadow-lg border-0 bg-card/95 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">Mirrors Overview</CardTitle>
                <div className="text-sm text-muted-foreground">
                  {filteredMirrors?.data.mirrors.length ?? 0} mirror
                  {filteredMirrors?.data.mirrors.length !== 1 ? "s" : ""} found
                </div>
              </div>

              {/* Search and Filters */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search mirrors..."
                    value={searchQuery}
                    onChange={(e) => {
                      setCurrentPage(1);
                      setSearchQuery(e.target.value);
                    }}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  <Select
                    value={statusFilter === null ? "all" : statusFilter}
                    onValueChange={(value) => {
                      if (value === "all") {
                        setStatusFilter(null);
                        return;
                      }
                      setStatusFilter(value as TaskStatus | null);
                    }}
                  >
                    <SelectTrigger className="w-32">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value={TaskStatus.Completed}>
                        Completed
                      </SelectItem>
                      <SelectItem value={TaskStatus.Downloading}>
                        Downloading
                      </SelectItem>
                      <SelectItem value={TaskStatus.Queued}>Queued</SelectItem>
                      <SelectItem value={TaskStatus.Failed}>Failed</SelectItem>
                      <SelectItem value={TaskStatus.Cancelled}>
                        Cancelled
                      </SelectItem>
                      <SelectItem value={TaskStatus.Uploading}>
                        Uploading
                      </SelectItem>
                      <SelectItem value={TaskStatus.Extracting}>
                        Extracting
                      </SelectItem>
                      <SelectItem value={TaskStatus.Archiving}>
                        Archiving
                      </SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="video">Video</SelectItem>
                      <SelectItem value="audio">Audio</SelectItem>
                      <SelectItem value="software">Software</SelectItem>
                      <SelectItem value="archive">Archive</SelectItem>
                      <SelectItem value="document">Document</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              <div className="rounded-lg border border-border/50 overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead className="font-semibold">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            handleSort(GetMirrorsOrderByField.Name)
                          }
                          className="h-auto p-0 font-semibold hover:bg-transparent"
                        >
                          Title
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                      <TableHead className="font-semibold">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            handleSort(GetMirrorsOrderByField.Status)
                          }
                          className="h-auto p-0 font-semibold hover:bg-transparent"
                        >
                          Status
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                      <TableHead className="font-semibold">Progress</TableHead>
                      <TableHead className="font-semibold">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            handleSort(GetMirrorsOrderByField.Size)
                          }
                          className="h-auto p-0 font-semibold hover:bg-transparent"
                        >
                          Size
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                      <TableHead className="font-semibold">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            handleSort(GetMirrorsOrderByField.CreatedAt)
                          }
                          className="h-auto p-0 font-semibold hover:bg-transparent"
                        >
                          Created
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                      <TableHead className="font-semibold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isLoadingMirrors ? (
                      <TableRow>
                        <TableCell
                          colSpan={7}
                          className="text-center py-12 text-muted-foreground"
                        >
                          <div className="flex flex-col items-center gap-2">
                            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                            <p>Loading mirrors…</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : isErrorMirrors ? (
                      <TableRow>
                        <TableCell
                          colSpan={7}
                          className="text-center py-12 text-red-600"
                        >
                          <div className="flex flex-col items-center gap-2">
                            <AlertCircle className="h-8 w-8 opacity-70" />
                            <p>Failed to load mirrors. Please try again.</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : filteredMirrors?.data.mirrors.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={7}
                          className="text-center py-12 text-muted-foreground"
                        >
                          <div className="flex flex-col items-center gap-2">
                            <Search className="h-8 w-8 opacity-50" />
                            <p>No mirrors found matching your criteria</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredMirrors?.data.mirrors.map((mirror, index) => (
                        <TableRow
                          key={mirror.task_id}
                          className="hover:bg-muted/30 transition-colors duration-200 animate-fade-in"
                          style={{ animationDelay: `${index * 50}ms` }}
                        >
                          <TableCell className="font-medium max-w-xs">
                            <div className="truncate" title={mirror.name}>
                              <Link
                                to={`/mirrors/${mirror.task_id}`}
                                className="hover:underline"
                              >
                                {mirror.name}
                              </Link>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="secondary"
                              className={`${getStatusColor(
                                mirror.status
                              )} font-medium`}
                            >
                              {mirror.status.toUpperCase()}
                            </Badge>
                          </TableCell>
                          <TableCell className="w-32">
                            {mirror.status === TaskStatus.Downloading ? (
                              <div className="space-y-2">
                                <Progress
                                  value={mirror.progress_percentage}
                                  className="h-2"
                                />
                                <span className="text-xs text-muted-foreground font-medium">
                                  {mirror.progress_percentage}%
                                </span>
                              </div>
                            ) : (
                              <span className="text-sm text-muted-foreground font-medium">
                                {mirror.status === TaskStatus.Completed
                                  ? "100%"
                                  : mirror.status === TaskStatus.Queued
                                  ? "0%"
                                  : `${mirror.progress_percentage}%`}
                              </span>
                            )}
                          </TableCell>
                          <TableCell className="font-mono text-sm">
                            {humanFileSize(mirror.size_bytes)}
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm">
                            {timeAgo(mirror.created_at_utc)}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Link
                                to={`/mirrors/${mirror.task_id}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="h-8 w-8 p-0 hover-scale flex items-center justify-center rounded-md border border-transparent text-sm font-medium hover:bg-accent hover:text-accent-foreground"
                                title="View Details"
                              >
                                <Eye className="h-4 w-4" />
                              </Link>
                              {mirror.url && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  asChild
                                  className="h-8 w-8 p-0 hover-scale"
                                  title="Download"
                                >
                                  <a
                                    href={mirror.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    <ExternalLink className="h-4 w-4" />
                                  </a>
                                </Button>
                              )}
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  handleCopyShareLink(mirror.upload_url || "")
                                }
                                className="h-8 w-8 p-0 hover-scale"
                                title="Copy Share Link"
                              >
                                <Copy className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between px-6 py-4 border-t bg-muted/20">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Show</span>
                    <Select
                      value={itemsPerPage.toString()}
                      onValueChange={(value) => {
                        setItemsPerPage(Number(value));
                        setCurrentPage(1);
                      }}
                    >
                      <SelectTrigger className="w-20 h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5</SelectItem>
                        <SelectItem value="10">10</SelectItem>
                        <SelectItem value="20">20</SelectItem>
                        <SelectItem value="50">50</SelectItem>
                      </SelectContent>
                    </Select>
                    <span>per page</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                      Page {currentPage} of {totalPages} (
                      {filteredMirrors?.data.mirrors.length} total)
                    </span>

                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setCurrentPage(Math.max(1, currentPage - 1))
                        }
                        disabled={currentPage === 1}
                        className="h-8 w-8 p-0"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>

                      {Array.from(
                        { length: Math.min(5, totalPages) },
                        (_, i) => {
                          let pageNum;
                          if (totalPages <= 5) {
                            pageNum = i + 1;
                          } else if (currentPage <= 3) {
                            pageNum = i + 1;
                          } else if (currentPage >= totalPages - 2) {
                            pageNum = totalPages - 4 + i;
                          } else {
                            pageNum = currentPage - 2 + i;
                          }

                          return (
                            <Button
                              key={pageNum}
                              variant={
                                currentPage === pageNum ? "default" : "outline"
                              }
                              size="sm"
                              onClick={() => setCurrentPage(pageNum)}
                              className="h-8 w-8 p-0"
                            >
                              {pageNum}
                            </Button>
                          );
                        }
                      )}

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setCurrentPage(Math.min(totalPages, currentPage + 1))
                        }
                        disabled={currentPage === totalPages}
                        className="h-8 w-8 p-0"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};
