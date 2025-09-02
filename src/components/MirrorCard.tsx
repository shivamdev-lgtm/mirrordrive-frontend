import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Share2, Download, Copy, Trash2 } from "lucide-react";
import { useState } from "react";
import { Mirror, TaskStatus } from "@/models/Mirror";
import { useNavigate } from "react-router-dom";
import { timeAgo } from "@/lib/utils";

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
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const handleCopyLink = () => {
    if (upload_url) {
      navigator.clipboard.writeText(upload_url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Card
      className="glass glass-hover transition-smooth p-4 space-y-4 cursor-pointer"
      onClick={() => navigate(`/mirrors/${task_id}`)}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <div className="p-2 rounded-lg bg-secondary/50">
            {/* {getTypeIcon(type)} */}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-foreground truncate m-w-[80%]">
              {name ?? "Untitled Task"}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary" className="text-xs">
                {/* {type.toUpperCase()} */}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {size_bytes}
              </span>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-muted-foreground">
                {timeAgo(created_at_utc)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {upload_url && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopyLink}
              className="h-8 w-8 p-0 hover:bg-secondary/50"
            >
              {copied ? (
                <Copy className="h-3 w-3 text-success" />
              ) : (
                <Share2 className="h-3 w-3" />
              )}
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 hover:bg-destructive/20 hover:text-destructive"
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className={`text-sm font-medium ${getStatusColor(status)}`}>
            {status?.charAt(0).toUpperCase() + status?.slice(1) || "Queued"}
          </span>
          {status === TaskStatus.Downloading && (
            <span className="text-xs text-muted-foreground">
              {progress_percentage ?? 0}%
            </span>
          )}
        </div>

        {status === TaskStatus.Downloading && (
          <Progress
            value={progress_percentage ?? 0}
            className="h-1.5 bg-secondary/50"
          />
        )}

        {status === TaskStatus.Completed && upload_url && (
          <Button
            variant="secondary"
            size="sm"
            className="w-full transition-smooth"
            onClick={() => window.open(upload_url)}
          >
            <Download className="h-4 w-4 mr-2" />
            Download from Google Drive
          </Button>
        )}
      </div>
    </Card>
  );
};
