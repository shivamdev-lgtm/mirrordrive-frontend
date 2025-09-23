import { useParams, useNavigate } from "react-router-dom";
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
  PlayCircle,
  PauseCircle,
  RefreshCw
} from "lucide-react";
import { useState } from "react";
import heroBackground from "../assets/hero-bg.jpg";
import { FileTree, type FileNode } from "../components/FileTree";

// Mock data with recursive folder structure - in real app this would come from API
const mockMirror = {
  id: "1",
  title: "Ubuntu 22.04.3 Desktop ISO",
  type: "archive" as const,
  status: "downloading" as ('downloading' | 'completed' | 'failed' | 'queued'),
  progress: 73,
  size: "4.7 GB",
  downloadedSize: "3.4 GB",
  createdAt: "2024-01-15T10:30:00Z",
  estimatedCompletion: "12 minutes",
  downloadSpeed: "8.5 MB/s",
  seeds: 45,
  peers: 128,
  downloadUrl: "https://drive.google.com/file/d/example1",
  shareUrl: "https://mirror-vault.com/share/ubuntu-desktop-iso",
  originalUrl: "magnet:?xt=urn:btih:example123&dn=Ubuntu+22.04.3",
  files: [
    {
      name: "ubuntu-22.04.3-desktop-amd64.iso",
      size: "4.7 GB",
      selected: true,
      type: "file" as const
    },
    {
      name: "documentation",
      selected: true,
      type: "folder" as const,
      children: [
        {
          name: "README.txt",
          size: "2.1 KB",
          selected: true,
          type: "file" as const
        },
        {
          name: "guides",
          selected: false,
          type: "folder" as const,
          children: [
            {
              name: "installation-guide.pdf",
              size: "850 KB",
              selected: false,
              type: "file" as const
            },
            {
              name: "troubleshooting.md",
              size: "15 KB",
              selected: false,
              type: "file" as const
            }
          ]
        },
        {
          name: "changelog.txt",
          size: "5.2 KB",
          selected: true,
          type: "file" as const
        }
      ]
    },
    {
      name: "checksums",
      selected: false,
      type: "folder" as const,
      children: [
        {
          name: "SHA256SUMS",
          size: "156 B",
          selected: false,
          type: "file" as const
        },
        {
          name: "SHA256SUMS.gpg",
          size: "833 B",
          selected: false,
          type: "file" as const
        }
      ]
    },
    {
      name: "extras",
      selected: false,
      type: "folder" as const,
      children: [
        {
          name: "wallpapers",
          selected: false,
          type: "folder" as const,
          children: [
            {
              name: "ubuntu-default.jpg",
              size: "2.1 MB",
              selected: false,
              type: "file" as const
            },
            {
              name: "community",
              selected: false,
              type: "folder" as const,
              children: [
                {
                  name: "sunset.jpg",
                  size: "1.8 MB",
                  selected: false,
                  type: "file" as const
                },
                {
                  name: "mountains.jpg",
                  size: "2.3 MB",
                  selected: false,
                  type: "file" as const
                }
              ]
            }
          ]
        },
        {
          name: "fonts",
          selected: false,
          type: "folder" as const,
          children: [
            {
              name: "ubuntu-font-family.zip",
              size: "1.2 MB",
              selected: false,
              type: "file" as const
            }
          ]
        }
      ]
    }
  ] as FileNode[],
  settings: {
    extractAfterDownload: false,
    deleteAfterExtract: true,
    bandwidth: "unlimited"
  }
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'video': return <Film className="h-5 w-5" />;
    case 'audio': return <Music className="h-5 w-5" />;
    case 'document': return <FileText className="h-5 w-5" />;
    case 'archive': return <Archive className="h-5 w-5" />;
    default: return <FileText className="h-5 w-5" />;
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

const MirrorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (mockMirror.shareUrl) {
      navigator.clipboard.writeText(mockMirror.shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleToggleFileSelection = (path: string[]) => {
    // In real app, this would update the selection state
    console.log('Toggle selection for:', path.join('/'));
  };

  const getTotalFileCount = (files: FileNode[]): number => {
    return files.reduce((count, file) => {
      if (file.type === 'file') {
        return count + 1;
      } else if (file.children) {
        return count + getTotalFileCount(file.children);
      }
      return count;
    }, 0);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Background */}
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        <Header />
        
        <main className="container mx-auto px-6 py-8">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-6 hover:bg-secondary/50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Header Card */}
              <Card className="glass">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-secondary/50">
                        {getTypeIcon(mockMirror.type)}
                      </div>
                      <div>
                        <CardTitle className="text-xl mb-2">{mockMirror.title}</CardTitle>
                        <div className="flex items-center gap-3">
                          <Badge variant="secondary">{mockMirror.type.toUpperCase()}</Badge>
                          <span className={`text-sm font-medium ${getStatusColor(mockMirror.status)}`}>
                            {mockMirror.status.charAt(0).toUpperCase() + mockMirror.status.slice(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {mockMirror.status === 'downloading' && (
                        <>
                          <Button variant="outline" size="sm">
                            <PauseCircle className="h-4 w-4 mr-2" />
                            Pause
                          </Button>
                          <Button variant="outline" size="sm">
                            <RefreshCw className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                      <Button variant="outline" size="sm" onClick={handleCopyLink}>
                        {copied ? <Copy className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
                      </Button>
                      <Button variant="outline" size="sm" className="hover:bg-destructive/20 hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {mockMirror.status === 'downloading' && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Progress: {mockMirror.downloadedSize} / {mockMirror.size}</span>
                        <span>{mockMirror.progress}%</span>
                      </div>
                      <Progress value={mockMirror.progress} className="h-2" />
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Speed: {mockMirror.downloadSpeed}</span>
                        <span>ETA: {mockMirror.estimatedCompletion}</span>
                      </div>
                    </div>
                  )}
                  
                  {mockMirror.status === 'completed' && mockMirror.downloadUrl && (
                    <Button className="w-full gradient-primary">
                      <Download className="h-4 w-4 mr-2" />
                      Download from Google Drive
                    </Button>
                  )}
                </CardContent>
              </Card>

              {/* File Tree */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Files ({getTotalFileCount(mockMirror.files)} files, {mockMirror.files.length} items)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="max-h-96 overflow-y-auto">
                    <FileTree 
                      files={mockMirror.files} 
                      onToggleSelect={handleToggleFileSelection}
                    />
                  </div>
                </CardContent>
              </Card>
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
                    <span className="font-medium">{mockMirror.size}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Seeds</span>
                    </div>
                    <span className="font-medium text-success">{mockMirror.seeds}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Peers</span>
                    </div>
                    <span className="font-medium text-info">{mockMirror.peers}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Created</span>
                    </div>
                    <span className="text-sm">
                      {new Date(mockMirror.createdAt).toLocaleDateString()}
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
                    <Badge variant={mockMirror.settings.extractAfterDownload ? "default" : "secondary"}>
                      {mockMirror.settings.extractAfterDownload ? "Yes" : "No"}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Delete after extract</span>
                    <Badge variant={mockMirror.settings.deleteAfterExtract ? "default" : "secondary"}>
                      {mockMirror.settings.deleteAfterExtract ? "Yes" : "No"}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Bandwidth limit</span>
                    <Badge variant="outline">{mockMirror.settings.bandwidth}</Badge>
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
                    {mockMirror.originalUrl}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MirrorDetails;