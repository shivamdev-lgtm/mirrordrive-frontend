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
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ExternalLink, Eye, Copy, ArrowUpDown, ChevronLeft, ChevronRight, Search, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock data - expanded for pagination demo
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
  },
  {
    id: "6",
    title: "Windows 11 Pro ISO",
    type: "software" as const,
    status: "completed" as const,
    progress: 100,
    size: "5.2 GB",
    createdAt: "3 hours ago",
    downloadUrl: "https://drive.google.com/file/d/example6",
    shareUrl: "https://mirror-vault.com/share/windows-11-pro"
  },
  {
    id: "7",
    title: "Avengers Endgame 4K HDR",
    type: "video" as const,
    status: "downloading" as const,
    progress: 23,
    size: "18.7 GB",
    createdAt: "1 hour ago",
    shareUrl: "https://mirror-vault.com/share/avengers-endgame-4k"
  },
  {
    id: "8",
    title: "Node.js Complete Course",
    type: "archive" as const,
    status: "completed" as const,
    progress: 100,
    size: "3.1 GB",
    createdAt: "2 days ago",
    downloadUrl: "https://drive.google.com/file/d/example8",
    shareUrl: "https://mirror-vault.com/share/nodejs-course"
  },
  {
    id: "9",
    title: "Logic Pro X Sample Pack",
    type: "audio" as const,
    status: "queued" as const,
    progress: 0,
    size: "450 MB",
    createdAt: "10 minutes ago",
    shareUrl: "https://mirror-vault.com/share/logic-pro-samples"
  },
  {
    id: "10",
    title: "React Documentation PDF",
    type: "document" as const,
    status: "failed" as const,
    progress: 78,
    size: "12 MB",
    createdAt: "4 hours ago",
    shareUrl: "https://mirror-vault.com/share/react-docs"
  },
  {
    id: "11",
    title: "Blender 4.0 Installation Files",
    type: "software" as const,
    status: "completed" as const,
    progress: 100,
    size: "487 MB",
    createdAt: "1 day ago",
    downloadUrl: "https://drive.google.com/file/d/example11",
    shareUrl: "https://mirror-vault.com/share/blender-4-0"
  },
  {
    id: "12",
    title: "Best of 2023 Music Collection",
    type: "audio" as const,
    status: "downloading" as const,
    progress: 89,
    size: "1.2 GB",
    createdAt: "30 minutes ago",
    shareUrl: "https://mirror-vault.com/share/best-of-2023"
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
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  // Filter and search state
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  
  // Sort state (mock UI only)
  const [sortField, setSortField] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  
  // Calculate pagination
  const filteredMirrors = mockMirrors.filter(mirror => {
    const matchesSearch = mirror.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || mirror.status === statusFilter;
    const matchesType = typeFilter === "all" || mirror.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });
  
  const totalPages = Math.ceil(filteredMirrors.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentMirrors = filteredMirrors.slice(startIndex, endIndex);
  
  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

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
        
        <main className="container mx-auto px-4 py-8 animate-fade-in">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              All Mirrors
            </h1>
            <p className="text-muted-foreground text-lg">Manage and view all your file mirrors in one place</p>
          </div>

          <Card className="shadow-lg border-0 bg-card/95 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">Mirrors Overview</CardTitle>
                <div className="text-sm text-muted-foreground">
                  {filteredMirrors.length} mirror{filteredMirrors.length !== 1 ? 's' : ''} found
                </div>
              </div>
              
              {/* Search and Filters */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search mirrors..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="downloading">Downloading</SelectItem>
                      <SelectItem value="queued">Queued</SelectItem>
                      <SelectItem value="failed">Failed</SelectItem>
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
                          onClick={() => handleSort('title')}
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
                          onClick={() => handleSort('type')}
                          className="h-auto p-0 font-semibold hover:bg-transparent"
                        >
                          Type
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                      <TableHead className="font-semibold">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSort('status')}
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
                          onClick={() => handleSort('size')}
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
                          onClick={() => handleSort('createdAt')}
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
                    {currentMirrors.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
                          <div className="flex flex-col items-center gap-2">
                            <Search className="h-8 w-8 opacity-50" />
                            <p>No mirrors found matching your criteria</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      currentMirrors.map((mirror, index) => (
                        <TableRow 
                          key={mirror.id} 
                          className="hover:bg-muted/30 transition-colors duration-200 animate-fade-in"
                          style={{ animationDelay: `${index * 50}ms` }}
                        >
                          <TableCell className="font-medium max-w-xs">
                            <div className="truncate" title={mirror.title}>
                              {mirror.title}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary" className={`${getTypeColor(mirror.type)} font-medium`}>
                              {mirror.type}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary" className={`${getStatusColor(mirror.status)} font-medium`}>
                              {mirror.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="w-32">
                            {mirror.status === 'downloading' ? (
                              <div className="space-y-2">
                                <Progress value={mirror.progress} className="h-2" />
                                <span className="text-xs text-muted-foreground font-medium">{mirror.progress}%</span>
                              </div>
                            ) : (
                              <span className="text-sm text-muted-foreground font-medium">
                                {mirror.status === 'completed' ? '100%' : mirror.status === 'queued' ? '0%' : `${mirror.progress}%`}
                              </span>
                            )}
                          </TableCell>
                          <TableCell className="font-mono text-sm">{mirror.size}</TableCell>
                          <TableCell className="text-muted-foreground text-sm">{mirror.createdAt}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleViewDetails(mirror.id)}
                                className="h-8 w-8 p-0 hover-scale"
                                title="View Details"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              {mirror.downloadUrl && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  asChild
                                  className="h-8 w-8 p-0 hover-scale"
                                  title="Download"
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
                    <Select value={itemsPerPage.toString()} onValueChange={(value) => {
                      setItemsPerPage(Number(value));
                      setCurrentPage(1);
                    }}>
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
                      Page {currentPage} of {totalPages} ({filteredMirrors.length} total)
                    </span>
                    
                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="h-8 w-8 p-0"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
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
                            variant={currentPage === pageNum ? "default" : "outline"}
                            size="sm"
                            onClick={() => setCurrentPage(pageNum)}
                            className="h-8 w-8 p-0"
                          >
                            {pageNum}
                          </Button>
                        );
                      })}
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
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

export default AllMirrors;