import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";

interface BandwidthMeterProps {
  used: number;
  total: number;
}

export const BandwidthMeter = ({ used, total }: BandwidthMeterProps) => {
  const percentage = (used / total) * 100;
  const formatBytes = (bytes: number) => {
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) return '0 B';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <Card className="glass glass-hover transition-smooth p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Bandwidth Usage</h3>
          <span className="text-sm text-muted-foreground">
            {formatBytes(used)} / {formatBytes(total)}
          </span>
        </div>
        
        <Progress 
          value={percentage} 
          className="h-2 bg-secondary/50"
        />
        
        <div className="flex justify-between text-sm">
          <span className={`${percentage > 80 ? 'text-warning' : percentage > 90 ? 'text-destructive' : 'text-success'}`}>
            {percentage.toFixed(1)}% used
          </span>
          <span className="text-muted-foreground">
            {formatBytes(total - used)} remaining
          </span>
        </div>
      </div>
    </Card>
  );
};