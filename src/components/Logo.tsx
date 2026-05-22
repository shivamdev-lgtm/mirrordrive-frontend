import { Cloud } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export const Logo = ({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) => {
  return (
    <Link
      to="/"
      className={cn(
        "flex min-w-0 items-center gap-3 rounded-lg text-foreground outline-none transition-smooth focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white shadow-lift">
        <Cloud className="h-5 w-5" />
      </span>
      {!compact && (
        <span className="min-w-0">
          <span className="block truncate text-base font-semibold leading-5">
            MirrorDrive
          </span>
          <span className="block truncate text-xs text-text-secondary">
            Cloud mirroring
          </span>
        </span>
      )}
    </Link>
  );
};
