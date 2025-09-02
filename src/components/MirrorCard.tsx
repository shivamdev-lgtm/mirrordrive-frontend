import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Share2,
  Download,
  Copy,
  Trash2,
  FileText,
  Film,
  Music,
  Archive,
} from "lucide-react";
import { useState } from "react";
import { Mirror, TaskType } from "@/models/Mirror";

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

const getStatusColor = (status: TaskType) => {
  switch (status) {
    case TaskType.Completed:
      return "text-success";
    case TaskType.Downloading:
      return "text-info";
    case TaskType.Failed:
      return "text-destructive";
    case TaskType.Queued:
      return "text-warning";
    default:
      return "text-muted-foreground";
  }
};

export const MirrorCard = ({
  name,
  upload_id,
  task_id,
  created_at_utc,
  size_bytes,
  task_type: status,
}: Mirror) => {
  const [copied, setCopied] = useState(false);
  const sharedURL =
    "https://drive.google.com/uc?export=download&id=" + upload_id;

  const handleCopyLink = () => {
    if (upload_id) {
      navigator.clipboard.writeText(sharedURL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Card className="glass glass-hover transition-smooth p-4 space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <div className="p-2 rounded-lg bg-secondary/50">
            {/* {getTypeIcon(type)} */}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-foreground truncate m-w-[80%]">
              {name}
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
                {created_at_utc}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {sharedURL && (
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
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
          {status === TaskType.Downloading && (
            <span className="text-xs text-muted-foreground">
              {(5000 / size_bytes) * 100}%
            </span>
          )}
        </div>

        {status === TaskType.Downloading && (
          <Progress
            value={(5000 / size_bytes) * 100}
            className="h-1.5 bg-secondary/50"
          />
        )}

        {status === "completed" && sharedURL && (
          <Button
            variant="secondary"
            size="sm"
            className="w-full transition-smooth"
            onClick={() => window.open(sharedURL)}
          >
            <Download className="h-4 w-4 mr-2" />
            Download from Google Drive
          </Button>
        )}
      </div>
    </Card>
  );
};
