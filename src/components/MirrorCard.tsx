import { Link } from "react-router-dom";
import { Copy, ExternalLink, FileText, MoreVertical, Share2 } from "lucide-react";
import { Mirror, TaskStatus } from "@/models/Mirror";
import { humanFileSize, timeAgo } from "@/lib/utils";
import {
  formatStatus,
  getProgressPercent,
  getStatusBadgeClass,
  isActiveMirror,
} from "@/lib/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export const MirrorCard = ({ mirror }: { mirror: Mirror }) => {
  const { toast } = useToast();
  const progress = getProgressPercent(mirror);

  const handleCopyLink = async () => {
    if (!mirror.upload_url) return;
    await navigator.clipboard.writeText(mirror.upload_url);
    toast({
      title: "Link copied",
      description: "The Google Drive link is ready to share.",
    });
  };

  return (
    <Card className="group overflow-hidden p-0 hover:border-border-default hover:bg-surface-3">
      <div className="flex items-start gap-3 p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-3 text-text-secondary group-hover:text-foreground">
          <FileText className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1">
          <Link
            to={`/mirrors/${mirror.task_id}`}
            className="block truncate text-sm font-semibold text-foreground hover:text-primary"
            title={mirror.name}
          >
            {mirror.name || "Untitled mirror"}
          </Link>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-text-secondary">
            <span className="font-mono tabular">{humanFileSize(mirror.size_bytes)}</span>
            <span>•</span>
            <span>{timeAgo(mirror.created_at_utc)}</span>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Mirror actions">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="border-border-subtle bg-surface-3">
            <DropdownMenuItem asChild>
              <Link to={`/mirrors/${mirror.task_id}`}>
                <ExternalLink className="mr-2 h-4 w-4" />
                View details
              </Link>
            </DropdownMenuItem>
            {mirror.upload_url && (
              <DropdownMenuItem onClick={handleCopyLink}>
                <Share2 className="mr-2 h-4 w-4" />
                Copy Drive link
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="space-y-3 border-t border-border-subtle p-4 pt-3">
        <div className="flex items-center justify-between gap-3">
          <Badge className={cn("capitalize", getStatusBadgeClass(mirror.status))}>
            {formatStatus(mirror.status)}
          </Badge>
          {isActiveMirror(mirror.status) && (
            <span className="font-mono text-xs tabular text-text-secondary">
              {progress.toFixed(1)}%
            </span>
          )}
        </div>

        {mirror.status !== TaskStatus.Completed && mirror.status !== TaskStatus.Failed && (
          <Progress value={progress} aria-label={`${formatStatus(mirror.status)} progress`} />
        )}

        <div className="flex gap-2">
          <Button asChild variant="secondary" size="sm" className="flex-1">
            <Link to={`/mirrors/${mirror.task_id}`}>Details</Link>
          </Button>
          {mirror.status === TaskStatus.Completed && mirror.upload_url && (
            <Button asChild size="sm" className="flex-1">
              <a href={mirror.upload_url} target="_blank" rel="noopener noreferrer">
                <Copy className="h-4 w-4" />
                Drive
              </a>
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};
