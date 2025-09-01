import { MirrorCard } from "./MirrorCard";
import { MirrorFilters } from "./MirrorFilters";
import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Activity, CheckCircle, Clock, AlertCircle } from "lucide-react";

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
    createdAt: "15 minutes ago"
  },
  {
    id: "3",
    title: "The Matrix (1999) - 4K Remaster",
    type: "video" as const,
    status: "completed" as const,
    progress: 100,
    size: "15.2 GB", 
    createdAt: "1 day ago",
    downloadUrl: "https://drive.google.com/file/d/example2",
    shareUrl: "https://mirror-vault.com/share/matrix-4k"
  },
  {
    id: "4",
    title: "React Documentation PDF",
    type: "document" as const,
    status: "queued" as const,
    progress: 0,
    size: "2.1 MB",
    createdAt: "5 minutes ago"
  },
  {
    id: "5",
    title: "Complete Python Course Archive",
    type: "archive" as const,
    status: "failed" as const,
    progress: 0,
    size: "8.9 GB",
    createdAt: "3 hours ago"
  },
  {
    id: "6",
    title: "Lofi Hip Hop Mix - Study Beats",
    type: "audio" as const,
    status: "completed" as const,
    progress: 100,
    size: "156 MB",
    createdAt: "6 hours ago",
    downloadUrl: "https://drive.google.com/file/d/example3",
    shareUrl: "https://mirror-vault.com/share/lofi-mix"
  }
];

export const MirrorGrid = () => {
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  // Calculate status counts
  const statusCounts = useMemo(() => {
    return mockMirrors.reduce((acc, mirror) => {
      acc[mirror.status] = (acc[mirror.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }, []);

  // Filter mirrors based on selected filters
  const filteredMirrors = useMemo(() => {
    return mockMirrors.filter(mirror => {
      const statusMatch = selectedStatus === 'all' || mirror.status === selectedStatus;
      const typeMatch = selectedType === 'all' || mirror.type === selectedType;
      return statusMatch && typeMatch;
    });
  }, [selectedStatus, selectedType]);

  // Separate ongoing and completed mirrors
  const ongoingMirrors = filteredMirrors.filter(mirror => 
    mirror.status === 'downloading' || mirror.status === 'queued'
  );
  const completedMirrors = filteredMirrors.filter(mirror => 
    mirror.status === 'completed'
  );
  const failedMirrors = filteredMirrors.filter(mirror => 
    mirror.status === 'failed'
  );

  const handleClearFilters = () => {
    setSelectedStatus('all');
    setSelectedType('all');
  };

  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="glass">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Activity className="h-5 w-5 text-info" />
              <div>
                <div className="text-2xl font-bold">{statusCounts.downloading || 0}</div>
                <div className="text-xs text-muted-foreground">Downloading</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="glass">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-success" />
              <div>
                <div className="text-2xl font-bold">{statusCounts.completed || 0}</div>
                <div className="text-xs text-muted-foreground">Completed</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="glass">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-warning" />
              <div>
                <div className="text-2xl font-bold">{statusCounts.queued || 0}</div>
                <div className="text-xs text-muted-foreground">Queued</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="glass">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-destructive" />
              <div>
                <div className="text-2xl font-bold">{statusCounts.failed || 0}</div>
                <div className="text-xs text-muted-foreground">Failed</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <MirrorFilters
        selectedStatus={selectedStatus}
        selectedType={selectedType}
        onStatusChange={setSelectedStatus}
        onTypeChange={setSelectedType}
        onClearFilters={handleClearFilters}
        statusCounts={statusCounts}
      />

      {/* Ongoing Downloads */}
      {ongoingMirrors.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Active Downloads</h3>
            <div className="text-sm text-muted-foreground">
              {ongoingMirrors.length} ongoing
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ongoingMirrors.map((mirror) => (
              <MirrorCard key={mirror.id} {...mirror} />
            ))}
          </div>
        </div>
      )}

      {/* Completed Downloads */}
      {completedMirrors.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Completed</h3>
            <div className="text-sm text-muted-foreground">
              {completedMirrors.length} completed
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {completedMirrors.map((mirror) => (
              <MirrorCard key={mirror.id} {...mirror} />
            ))}
          </div>
        </div>
      )}

      {/* Failed Downloads */}
      {failedMirrors.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Failed</h3>
            <div className="text-sm text-muted-foreground">
              {failedMirrors.length} failed
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {failedMirrors.map((mirror) => (
              <MirrorCard key={mirror.id} {...mirror} />
            ))}
          </div>
        </div>
      )}

      {/* No Results */}
      {filteredMirrors.length === 0 && (
        <div className="text-center py-12">
          <div className="text-muted-foreground">
            No mirrors found matching your filters.
          </div>
        </div>
      )}
    </div>
  );
};