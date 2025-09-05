import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Share2, Trash2, FileText, MoreVertical } from "lucide-react";
import { Mirror, TaskStatus } from "@/models/Mirror";
import { Link, useNavigate } from "react-router-dom";
import { humanFileSize, timeAgo } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { useToast } from "@/hooks/use-toast";

// const getTypeIcon = (type: TaskType) => {
//   switch (type) {
//     case "video":
//       return <Film className="h-4 w-4" />;
//     case "audio":
//       return <Music className="h-4 w-4" />;
//     case "document":
//       return <FileText className="h-4 w-4" />;
//     case "archive":
//       return <Archive className="h-4 w-4" />;
//     default:
//       return <FileText className="h-4 w-4" />;
//   }
// };

const getStatusColor = (status: TaskStatus) => {
  switch (status) {
    case TaskStatus.Completed:
      return "text-success";
    case TaskStatus.Downloading:
      return "text-info";
    case TaskStatus.Failed:
      return "text-destructive";
    case TaskStatus.Queued:
      return "text-warning";
    default:
      return "text-muted-foreground";
  }
};

export const MirrorCard = ({
  mirror: {
    task_id,
    name,
    size_bytes,
    status,
    created_at_utc,
    upload_url,
    progress_percentage,
    speed,
  },
}: {
  mirror: Mirror;
}) => {
  const navigate = useNavigate();
  const { toast, dismiss: dismissToast } = useToast();

  const handleCopyLink = () => {
    if (upload_url) {
      navigator.clipboard.writeText(upload_url);

      const { id } = toast({
        title: "Link Copied",
        description: "The shareable link has been copied to your clipboard.",
      });

      setTimeout(() => {
        dismissToast(id);
      }, 5000);
    }
  };

  return (
    <Card className="glass glass-hover transition-smooth p-4 space-y-4 cursor-pointer">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <div className="p-2 rounded-lg bg-secondary/50">
            <FileText className="h-4 w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-foreground truncate max-w-[80%]">
              {name ?? "Untitled Task"}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary" className="text-xs">
                {"Folder"}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {humanFileSize(size_bytes)}
              </span>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-muted-foreground">
                {timeAgo(created_at_utc)}
              </span>
            </div>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="relative h-8 w-8 rounded-full glass-hover"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="glass border-white/10" align="end">
            {/* Delete */}
            <DropdownMenuItem
              onClick={() => {}}
              className="p-2 flex gap-2 items-center text-destructive hover:bg-destructive/20 focus:bg-destructive/20"
            >
              <Trash2 className="h-3 w-3" />
              <span>Delete</span>
            </DropdownMenuItem>

            {/* Share */}
            {upload_url && (
              <DropdownMenuItem
                onClick={handleCopyLink}
                className="p-2 flex gap-2 items-center text-success hover:bg-white/10 focus:bg-white/10"
              >
                <Share2 className="h-3 w-3" />
                <span>Share</span>
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className={`text-sm font-medium ${getStatusColor(status)}`}>
            {status?.charAt(0).toUpperCase() + status?.slice(1) || "Queued"}
          </span>
        </div>

        <div className="flex gap-2 w-full">
          <Link
            to={`/mirrors/${task_id}`}
            className="w-full transition-smooth flex justify-center items-center p-2 rounded-md border border-border hover:bg-accent/80 text-foreground font-medium"
          >
            <FileText className="h-4 w-4 mr-2" />
            View Details
          </Link>
          {status === TaskStatus.Completed && upload_url && (
            <Link
              to={upload_url}
              target="_blank"
              className="w-full transition-smooth flex justify-center p-2 rounded-md bg-accent text-white font-medium"
            >
              Google Drive
            </Link>
          )}
        </div>
      </div>
    </Card>
  );
};
