import { useParams, Link, useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Download,
  Share2,
  Copy,
  Trash2,
  FileText,
  Film,
  Music,
  Archive,
  Calendar,
  HardDrive,
  Globe,
  Settings,
  PauseCircle,
  RefreshCw,
} from "lucide-react";
import { useEffect, useState } from "react";
import heroBackground from "../assets/hero-bg.jpg";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import { Mirror, PostDownloadTask, TaskStatus } from "@/models/Mirror";
import { humanFileSize, timeAgo } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useAuth0Token } from "@/hooks/useAuth0Token";
import { useGetMirrorFiles } from "@/api/useGetMirrorFiles";
import { FileTree } from "@/components/FileTree";
import { CircularSpinner } from "@/components/ui/circular-progress";
import { useMirrorItemsToFileNodes } from "@/hooks/useMirrorItemToFileNode";

const getTypeIcon = (type: string) => {
  switch (type) {
    case "video":
      return <Film className="h-5 w-5" />;
    case "audio":
      return <Music className="h-5 w-5" />;
    case "document":
      return <FileText className="h-5 w-5" />;
    case "archive":
      return <Archive className="h-5 w-5" />;
    default:
      return <FileText className="h-5 w-5" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "text-success";
    case "downloading":
      return "text-info";
    case "failed":
      return "text-destructive";
    case "queued":
      return "text-warning";
    default:
      return "text-muted-foreground";
  }
};

export const MirrorDetails = () => {
  const { id } = useParams();
  const [copied, setCopied] = useState(false);
  const [mirror, setMirror] = useState<Mirror | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const getToken = useAuth0Token();
  const {
    data: mirrorFiles,
    isLoading: isLoadingMirrorFiles,
    isError: isErrorMirrorFiles,
  } = useGetMirrorFiles(id ?? "", {
    enabled: !!id && !!mirror && mirror.status === TaskStatus.Completed,
  });

  const navigate = useNavigate();

  const fileNode = useMirrorItemsToFileNodes(mirrorFiles?.data.files || []);

  useEffect(() => {
    if (isErrorMirrorFiles) {
      toast({
        title: "Error",
        description: "Failed to load mirror files.",
        variant: "destructive",
      });
    }
  }, [isErrorMirrorFiles, toast]);

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    (async () => {
      try {
        await fetchEventSource(
          `${import.meta.env.VITE_BASE_URL}/api/mirror/${id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${await getToken()}`,
            },
            signal: controller.signal,

            // Stop immediately on bad initial response (prevents auto-retry)
            async onopen(res) {
              const isSSE = res.headers
                .get("content-type")
                ?.includes("text/event-stream");
              if (res.ok && isSSE) return; // proceed
              // Treat 4xx (except 429) as fatal
              if (res.status >= 400 && res.status < 500 && res.status !== 429) {
                throw new Error(`SSE failed: ${res.status} ${res.statusText}`);
              }
              // Otherwise allow the library to retry by not throwing
            },

            onmessage(event) {
              try {
                const parsed = JSON.parse(event.data);
                if (isMounted) setMirror(new Mirror(parsed));
              } catch {
                setError("Failed to parse mirror details.");
              }
            },

            onerror(err) {
              throw err;
            },
          }
        );
      } catch {
        // Only set error if we didn't unmount/abort
        if (isMounted && !controller.signal.aborted) {
          setError("Failed to load mirror details.");
        }
      }
    })();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [id]);

  useEffect(() => {
    if (error) {
      // Display error to user, e.g., using a toast notification
      toast({
        title: "Error",
        description: error,
        variant: "destructive",
      });
    }
  }, [error, toast]);

  const handleCopyLink = () => {
    if (mirror?.upload_url) {
      navigator.clipboard.writeText(mirror?.upload_url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Background */}
      <div
        className="fixed inset-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />

      {/* Content */}
      <div className="relative z-10">
        <Header />

        <main className="container mx-auto px-6 py-8">
          {/* Back Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(-1)}
            className="mb-6 rounded-lg bg-transparent max-w-fit hover:bg-secondary/50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          {mirror === null && !error && (
            <div className="text-center text-muted-foreground">
              Loading mirror details...
            </div>
          )}

          {error && (
            <div className="text-center text-muted-foreground">{error}</div>
          )}

          {!!mirror && !error && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Header Card */}
                <Card className="glass">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-secondary/50">
                          {/* {getTypeIcon(mirror?.type)} */}
                        </div>
                        <div>
                          <CardTitle className="text-xl mb-2">
                            {mirror?.name || "Unknown Mirror"}
                          </CardTitle>
                          <div className="flex items-center gap-3">
                            <Badge variant="secondary">
                              {/* {mirror?.type.toUpperCase()} */}
                            </Badge>
                            <span
                              className={`text-sm font-medium ${getStatusColor(
                                mirror?.status || "unknown"
                              )}`}
                            >
                              {mirror?.status.charAt(0).toUpperCase() +
                                mirror?.status.slice(1)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {mirror?.status === TaskStatus.Downloading && (
                          <>
                            <Button variant="outline" size="sm">
                              <PauseCircle className="h-4 w-4 mr-2" />
                              Cancel
                            </Button>
                            <Button variant="outline" size="sm">
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                          </>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleCopyLink}
                        >
                          {copied ? (
                            <Copy className="h-4 w-4" />
                          ) : (
                            <Share2 className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="hover:bg-destructive/20 hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {mirror?.status !== TaskStatus.Completed &&
                      mirror?.status !== TaskStatus.Failed &&
                      mirror?.status !== TaskStatus.Cancelled && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>
                              Progress:{" "}
                              {humanFileSize(mirror?.completed_length_bytes)} /{" "}
                              {humanFileSize(mirror?.size_bytes)}
                            </span>
                            <span>
                              {(mirror.progress_percentage * 100).toFixed(2)}%
                            </span>
                          </div>
                          <Progress
                            value={mirror.progress_percentage * 100}
                            className="h-2"
                          />
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>Speed: {humanFileSize(mirror?.speed)}/s</span>
                            <span>ETA: {mirror?.readable_eta}</span>
                          </div>
                        </div>
                      )}

                    {mirror?.status === TaskStatus.Completed &&
                      mirror?.upload_id && (
                        <Link
                          to={mirror.upload_url ?? "#"}
                          className="w-full gradient-primary p-4 rounded-lg flex items-center justify-center text-white font-medium hover:opacity-90 transition-smooth"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download from Google Drive
                        </Link>
                      )}
                  </CardContent>
                </Card>
                {mirror?.status === TaskStatus.Completed && (
                  <Card className="glass">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Files{" "}
                        {mirrorFiles?.data.files.length && (
                          <span>({mirrorFiles?.data.files.length})</span>
                        )}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {!isLoadingMirrorFiles &&
                        mirrorFiles?.data.files.length === 0 && (
                          <div className="text-center text-sm text-muted-foreground">
                            No files available.
                          </div>
                        )}

                      {isLoadingMirrorFiles ? (
                        <div className="flex items-center justify-center py-4">
                          <CircularSpinner size={32} strokeWidth={4} />
                        </div>
                      ) : (
                        <div>
                          {Object.values(fileNode).map((node) => (
                            <FileTree key={node.index} node={node} />
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Stats Card */}
                <Card className="glass">
                  <CardHeader>
                    <CardTitle className="text-lg">Mirror Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <HardDrive className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Total Size</span>
                      </div>
                      <span className="font-medium">
                        {humanFileSize(mirror?.size_bytes ?? 0)}
                      </span>
                    </div>

                    {mirror.status === TaskStatus.Downloading && (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Globe className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">Seeds</span>
                        </div>
                        <span className="font-medium text-success">
                          {mirror?.seed_count ?? 0}
                        </span>
                      </div>
                    )}

                    {mirror.status === TaskStatus.Downloading && (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Globe className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">Peers</span>
                        </div>
                        <span className="font-medium text-info">
                          {mirror?.peer_count ?? 0}
                        </span>
                      </div>
                    )}

                    <Separator />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Created</span>
                      </div>
                      <span className="text-sm">
                        {timeAgo(mirror?.created_at_utc || "")}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                {/* Settings Card */}
                <Card className="glass">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Settings className="h-5 w-5" />
                      Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Extract after download</span>
                      <Badge
                        variant={
                          mirror?.post_download_task ===
                          PostDownloadTask.Extract
                            ? "default"
                            : "secondary"
                        }
                      >
                        {mirror?.post_download_task === PostDownloadTask.Extract
                          ? "Yes"
                          : "No"}
                      </Badge>
                    </div>
                  </CardContent>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Archive after download</span>
                      <Badge
                        variant={
                          mirror?.post_download_task ===
                          PostDownloadTask.Archive
                            ? "default"
                            : "secondary"
                        }
                      >
                        {mirror?.post_download_task === PostDownloadTask.Archive
                          ? "Yes"
                          : "No"}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Source Card */}
                <Card className="glass">
                  <CardHeader>
                    <CardTitle className="text-lg">Source</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-xs text-muted-foreground break-all">
                      {mirror?.url || "No source URL available"}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
