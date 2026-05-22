import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import {
  ArrowLeft,
  Calendar,
  Copy,
  Download,
  FileText,
  Globe,
  HardDrive,
  Link as LinkIcon,
  RefreshCw,
  Settings,
} from "lucide-react";
import { useAuth0Token } from "@/hooks/useAuth0Token";
import { useToast } from "@/hooks/use-toast";
import { useGetMirrorFiles } from "@/api/useGetMirrorFiles";
import { FileTree } from "@/components/FileTree";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { CircularSpinner } from "@/components/ui/circular-progress";
import { useMirrorItemsToFileNodes } from "@/hooks/useMirrorItemToFileNode";
import { Mirror, PostDownloadTask, TaskStatus } from "@/models/Mirror";
import { humanFileSize, timeAgo } from "@/lib/utils";
import {
  formatStatus,
  getProgressPercent,
  getStatusBadgeClass,
  getStatusTextClass,
} from "@/lib/status";

const DetailRow = ({
  icon: Icon,
  label,
  value,
  mono = false,
}: {
  icon: typeof HardDrive;
  label: string;
  value: string;
  mono?: boolean;
}) => (
  <div className="flex items-start justify-between gap-4">
    <div className="flex items-center gap-2 text-sm text-text-secondary">
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </div>
    <span
      className={`max-w-[55%] truncate text-right text-sm text-foreground ${
        mono ? "font-mono tabular" : ""
      }`}
      title={value}
    >
      {value}
    </span>
  </div>
);

export const MirrorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const getToken = useAuth0Token();
  const [mirror, setMirror] = useState<Mirror | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    data: mirrorFiles,
    isLoading: isLoadingMirrorFiles,
    isError: isErrorMirrorFiles,
  } = useGetMirrorFiles(id ?? "", {
    enabled: !!id && !!mirror && mirror.status === TaskStatus.Completed,
  });

  const fileNode = useMirrorItemsToFileNodes(mirrorFiles?.data.files || []);
  const progress = getProgressPercent(mirror);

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
    if (!id) return;

    const controller = new AbortController();
    let mounted = true;

    (async () => {
      try {
        await fetchEventSource(`${import.meta.env.VITE_BASE_URL}/api/mirror/${id}`, {
          method: "GET",
          headers: {
            Accept: "text/event-stream",
            Authorization: `Bearer ${await getToken()}`,
          },
          signal: controller.signal,
          async onopen(res) {
            const isSSE = res.headers
              .get("content-type")
              ?.includes("text/event-stream");
            if (res.ok && isSSE) return;
            if (res.status >= 400 && res.status < 500 && res.status !== 429) {
              throw new Error(`SSE failed: ${res.status} ${res.statusText}`);
            }
          },
          onmessage(event) {
            try {
              const parsed = JSON.parse(event.data);
              if (mounted) setMirror(new Mirror(parsed));
            } catch {
              if (mounted) setError("Failed to parse mirror details.");
            }
          },
          onerror(err) {
            throw err;
          },
        });
      } catch {
        if (mounted && !controller.signal.aborted) {
          setError("Failed to load mirror details.");
        }
      }
    })();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [getToken, id]);

  useEffect(() => {
    if (!error) return;
    toast({
      title: "Error",
      description: error,
      variant: "destructive",
    });
  }, [error, toast]);

  const handleCopyLink = async () => {
    if (!mirror?.upload_url) return;
    await navigator.clipboard.writeText(mirror.upload_url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(-1)}
          className="w-fit"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        {mirror?.upload_url && (
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={handleCopyLink}>
              <Copy className="h-4 w-4" />
              {copied ? "Copied" : "Copy link"}
            </Button>
            <Button asChild size="sm">
              <a href={mirror.upload_url} target="_blank" rel="noopener noreferrer">
                <Download className="h-4 w-4" />
                Open Drive
              </a>
            </Button>
          </div>
        )}
      </div>

      {mirror === null && !error && (
        <Card className="flex min-h-80 items-center justify-center p-8">
          <CircularSpinner size={36} strokeWidth={5} />
        </Card>
      )}

      {error && (
        <Card className="border-error/30 bg-error-muted p-6 text-error">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p>{error}</p>
            <Button variant="secondary" size="sm" onClick={() => window.location.reload()}>
              <RefreshCw className="h-4 w-4" />
              Retry
            </Button>
          </div>
        </Card>
      )}

      {mirror && !error && (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6">
            <Card className="overflow-hidden p-0">
              <CardHeader className="border-b border-border-subtle">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0">
                    <Badge className={getStatusBadgeClass(mirror.status)}>
                      {formatStatus(mirror.status)}
                    </Badge>
                    <CardTitle className="mt-4 truncate text-2xl" title={mirror.name}>
                      {mirror.name || "Untitled mirror"}
                    </CardTitle>
                    <p className="mt-2 max-w-2xl truncate font-mono text-sm text-text-secondary">
                      {mirror.url || "No source URL"}
                    </p>
                  </div>
                  <div className={`text-sm font-medium ${getStatusTextClass(mirror.status)}`}>
                    {formatStatus(mirror.status)}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6 pt-5">
                {mirror.status !== TaskStatus.Completed &&
                  mirror.status !== TaskStatus.Failed &&
                  mirror.status !== TaskStatus.Cancelled && (
                    <section aria-live="polite" className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-text-secondary">Progress</span>
                        <span className="font-mono tabular">{progress.toFixed(2)}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                      <div className="grid gap-3 sm:grid-cols-3">
                        <div className="rounded-xl border border-border-subtle bg-surface-1 p-4">
                          <p className="text-xs text-text-tertiary">Downloaded</p>
                          <p className="mt-1 font-mono text-sm tabular">
                            {humanFileSize(mirror.completed_length_bytes)}
                          </p>
                        </div>
                        <div className="rounded-xl border border-border-subtle bg-surface-1 p-4">
                          <p className="text-xs text-text-tertiary">Speed</p>
                          <p className="mt-1 font-mono text-sm tabular">
                            {humanFileSize(mirror.speed)}/s
                          </p>
                        </div>
                        <div className="rounded-xl border border-border-subtle bg-surface-1 p-4">
                          <p className="text-xs text-text-tertiary">ETA</p>
                          <p className="mt-1 font-mono text-sm tabular">
                            {mirror.readable_eta}
                          </p>
                        </div>
                      </div>
                    </section>
                  )}

                {mirror.status === TaskStatus.Completed && mirror.upload_url && (
                  <Link
                    to={mirror.upload_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-success-muted px-4 text-sm font-semibold text-success transition-smooth hover:bg-success/20"
                  >
                    <Download className="h-4 w-4" />
                    Download from Google Drive
                  </Link>
                )}
              </CardContent>
            </Card>

            {mirror.status === TaskStatus.Completed && (
              <Card className="p-0">
                <CardHeader className="border-b border-border-subtle">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <FileText className="h-5 w-5" />
                    Files
                    {!!mirrorFiles?.data.files.length && (
                      <span className="text-text-secondary">
                        ({mirrorFiles.data.files.length})
                      </span>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-5">
                  {isLoadingMirrorFiles ? (
                    <div className="flex items-center justify-center py-8">
                      <CircularSpinner size={28} strokeWidth={4} />
                    </div>
                  ) : !mirrorFiles?.data.files.length ? (
                    <div className="rounded-xl border border-border-subtle bg-surface-1 p-6 text-center text-sm text-text-secondary">
                      No files available.
                    </div>
                  ) : (
                    <div className="rounded-xl border border-border-subtle bg-surface-1 p-2">
                      {Object.values(fileNode).map((node) => (
                        <FileTree key={node.index ?? node.name} node={node} />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          <aside className="space-y-6">
            <Card className="p-5">
              <h2 className="mb-4 text-lg font-semibold">Details</h2>
              <div className="space-y-4">
                <DetailRow
                  icon={HardDrive}
                  label="Total size"
                  value={humanFileSize(mirror.size_bytes)}
                  mono
                />
                <DetailRow
                  icon={Calendar}
                  label="Created"
                  value={timeAgo(mirror.created_at_utc)}
                />
                {mirror.status === TaskStatus.Downloading && (
                  <>
                    <DetailRow icon={Globe} label="Seeds" value={`${mirror.seed_count ?? 0}`} mono />
                    <DetailRow icon={Globe} label="Peers" value={`${mirror.peer_count ?? 0}`} mono />
                  </>
                )}
                <Separator />
                <DetailRow
                  icon={Settings}
                  label="Post action"
                  value={
                    mirror.post_download_task === PostDownloadTask.Extract
                      ? "Extract"
                      : mirror.post_download_task === PostDownloadTask.Archive
                        ? "Archive"
                        : "None"
                  }
                />
                <DetailRow
                  icon={LinkIcon}
                  label="Upload"
                  value={mirror.upload_id ? "Available" : "Pending"}
                />
              </div>
            </Card>

            <Card className="p-5">
              <h2 className="mb-3 text-lg font-semibold">Source</h2>
              <p className="break-all font-mono text-xs leading-5 text-text-secondary">
                {mirror.url || "No source URL available"}
              </p>
            </Card>
          </aside>
        </div>
      )}
    </div>
  );
};
