import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Share2, Download, Copy, Trash2, FileText, Film, Music, Archive } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface MirrorCardProps {
  id: string;
  title: string;
  type: 'video' | 'audio' | 'document' | 'archive';
  status: 'downloading' | 'completed' | 'failed' | 'queued';
  progress: number;
  size: string;
  createdAt: string;
  downloadUrl?: string;
  shareUrl?: string;
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'video': return <Film className="h-4 w-4" />;
    case 'audio': return <Music className="h-4 w-4" />;
    case 'document': return <FileText className="h-4 w-4" />;
    case 'archive': return <Archive className="h-4 w-4" />;
    default: return <FileText className="h-4 w-4" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed': return 'text-success';
    case 'downloading': return 'text-info';
    case 'failed': return 'text-destructive';
    case 'queued': return 'text-warning';
    default: return 'text-muted-foreground';
  }
};

export const MirrorCard = ({ 
  id, 
  title, 
  type, 
  status, 
  progress, 
  size, 
  createdAt, 
  downloadUrl,
  shareUrl 
}: MirrorCardProps) => {
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const handleCopyLink = () => {
    if (shareUrl) {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Card className="glass glass-hover transition-smooth p-4 space-y-4 cursor-pointer" onClick={() => navigate(`/mirror/${id}`)}>
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <div className="p-2 rounded-lg bg-secondary/50">
            {getTypeIcon(type)}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-foreground truncate hover:text-primary transition-smooth">{title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary" className="text-xs">
                {type.toUpperCase()}
              </Badge>
              <span className="text-xs text-muted-foreground">{size}</span>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-muted-foreground">{createdAt}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          {shareUrl && (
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
          {status === 'downloading' && (
            <span className="text-xs text-muted-foreground">{progress}%</span>
          )}
        </div>
        
        {status === 'downloading' && (
          <Progress value={progress} className="h-1.5 bg-secondary/50" />
        )}
        
        {status === 'completed' && downloadUrl && (
          <Button
            variant="secondary"
            size="sm"
            className="w-full transition-smooth"
            onClick={(e) => {
              e.stopPropagation();
              window.open(downloadUrl);
            }}
          >
            <Download className="h-4 w-4 mr-2" />
            Download from Google Drive
          </Button>
        )}
      </div>
    </Card>
  );
};