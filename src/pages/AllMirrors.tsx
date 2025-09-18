import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
import { ExternalLink, Eye, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock data - same structure as in MirrorGrid
const mockMirrors = [
  {
    id: "1",
    title: "Ubuntu 22.04.3 Desktop ISO",
    type: "archive" as const,
    status: "completed" as const,
    progress: 100,
    size: "4.7 GB",
    createdAt: "2 hours ago",
    downloadUrl: "https://drive.google.com/file/d/example1",
    shareUrl: "https://mirror-vault.com/share/ubuntu-desktop-iso"
  },
  {
    id: "2", 
    title: "Cyberpunk 2077 - Official Soundtrack",
    type: "audio" as const,
    status: "downloading" as const,
    progress: 67,
    size: "892 MB",
    createdAt: "15 minutes ago",
    shareUrl: "https://mirror-vault.com/share/cyberpunk-soundtrack"
  },
  {
    id: "3",
    title: "Adobe Photoshop 2024",
    type: "software" as const,
    status: "completed" as const,
    progress: 100,
    size: "2.1 GB",
    createdAt: "1 day ago",
    downloadUrl: "https://drive.google.com/file/d/example3",
    shareUrl: "https://mirror-vault.com/share/photoshop-2024"
  },
  {
    id: "4",
    title: "The Matrix (1999) - 4K UHD",
    type: "video" as const,
    status: "failed" as const,
    progress: 45,
    size: "25.3 GB",
    createdAt: "3 days ago",
    shareUrl: "https://mirror-vault.com/share/matrix-4k"
  },
  {
    id: "5",
    title: "Complete Works of Shakespeare",
    type: "document" as const,
    status: "queued" as const,
    progress: 0,
    size: "15 MB",
    createdAt: "5 minutes ago",
    shareUrl: "https://mirror-vault.com/share/shakespeare-complete"
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed': return 'text-green-600 bg-green-50 border-green-200';
    case 'downloading': return 'text-blue-600 bg-blue-50 border-blue-200';
    case 'queued': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    case 'failed': return 'text-red-600 bg-red-50 border-red-200';
    default: return 'text-gray-600 bg-gray-50 border-gray-200';
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'video': return 'text-purple-600 bg-purple-50 border-purple-200';
    case 'audio': return 'text-orange-600 bg-orange-50 border-orange-200';
    case 'software': return 'text-blue-600 bg-blue-50 border-blue-200';
    case 'archive': return 'text-green-600 bg-green-50 border-green-200';
    case 'document': return 'text-gray-600 bg-gray-50 border-gray-200';
    default: return 'text-gray-600 bg-gray-50 border-gray-200';
  }
};

const AllMirrors = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleCopyShareLink = async (shareUrl: string) => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Link copied!",
        description: "Share link has been copied to clipboard.",
      });
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Could not copy link to clipboard.",
        variant: "destructive",
      });
    }
  };

  const handleViewDetails = (id: string) => {
    navigate(`/mirror/${id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-5"
        style={{ backgroundImage: `url('/src/assets/hero-bg.jpg')` }}
      />
      
      <div className="relative z-10">
        <Header />
        
        <main className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">All Mirrors</h1>
            <p className="text-muted-foreground">Manage and view all your file mirrors in one place</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Mirrors Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Size</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockMirrors.map((mirror) => (
                      <TableRow key={mirror.id} className="hover:bg-muted/50">
                        <TableCell className="font-medium">{mirror.title}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={getTypeColor(mirror.type)}>
                            {mirror.type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={getStatusColor(mirror.status)}>
                            {mirror.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="w-32">
                          {mirror.status === 'downloading' ? (
                            <div className="space-y-1">
                              <Progress value={mirror.progress} className="h-2" />
                              <span className="text-xs text-muted-foreground">{mirror.progress}%</span>
                            </div>
                          ) : (
                            <span className="text-sm text-muted-foreground">
                              {mirror.status === 'completed' ? '100%' : mirror.status === 'queued' ? '0%' : `${mirror.progress}%`}
                            </span>
                          )}
                        </TableCell>
                        <TableCell>{mirror.size}</TableCell>
                        <TableCell className="text-muted-foreground">{mirror.createdAt}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleViewDetails(mirror.id)}
                              className="h-8 w-8 p-0"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            {mirror.downloadUrl && (
                              <Button
                                variant="ghost"
                                size="sm"
                                asChild
                                className="h-8 w-8 p-0"
                              >
                                <a href={mirror.downloadUrl} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-4 w-4" />
                                </a>
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleCopyShareLink(mirror.shareUrl)}
                              className="h-8 w-8 p-0"
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default AllMirrors;