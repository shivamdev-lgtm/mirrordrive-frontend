import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter, X } from "lucide-react";

interface MirrorFiltersProps {
  selectedStatus: string;
  selectedType: string;
  onStatusChange: (status: string) => void;
  onTypeChange: (type: string) => void;
  onClearFilters: () => void;
  statusCounts: Record<string, number>;
}

export const MirrorFilters = ({ 
  selectedStatus, 
  selectedType, 
  onStatusChange, 
  onTypeChange, 
  onClearFilters,
  statusCounts 
}: MirrorFiltersProps) => {
  const hasActiveFilters = selectedStatus !== 'all' || selectedType !== 'all';

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Filters:</span>
        </div>
        
        <Select value={selectedStatus} onValueChange={onStatusChange}>
          <SelectTrigger className="w-[140px] glass">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">
              All Status ({Object.values(statusCounts).reduce((a, b) => a + b, 0)})
            </SelectItem>
            <SelectItem value="downloading">
              Downloading ({statusCounts.downloading || 0})
            </SelectItem>
            <SelectItem value="completed">
              Completed ({statusCounts.completed || 0})
            </SelectItem>
            <SelectItem value="queued">
              Queued ({statusCounts.queued || 0})
            </SelectItem>
            <SelectItem value="failed">
              Failed ({statusCounts.failed || 0})
            </SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedType} onValueChange={onTypeChange}>
          <SelectTrigger className="w-[120px] glass">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="video">Video</SelectItem>
            <SelectItem value="audio">Audio</SelectItem>
            <SelectItem value="document">Document</SelectItem>
            <SelectItem value="archive">Archive</SelectItem>
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClearFilters}
            className="glass"
          >
            <X className="h-3 w-3 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {hasActiveFilters && (
        <div className="flex gap-2">
          {selectedStatus !== 'all' && (
            <Badge variant="secondary" className="glass">
              Status: {selectedStatus}
            </Badge>
          )}
          {selectedType !== 'all' && (
            <Badge variant="secondary" className="glass">
              Type: {selectedType}
            </Badge>
          )}
        </div>
      )}
    </div>
  );
};