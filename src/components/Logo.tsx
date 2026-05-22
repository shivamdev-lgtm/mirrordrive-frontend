import { Link } from "react-router-dom";
import darkLogo from "@/assets/Dark_Mode.png";
import lightLogo from "@/assets/Light_Mode.png";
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
        "group flex min-w-0 items-center rounded-lg text-foreground outline-none transition-smooth focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
      aria-label="MirrorDrive home"
    >
      <span
        className={cn(
          "relative block shrink-0 overflow-hidden transition-smooth",
          compact ? "h-9 w-9" : "h-10 w-40 sm:w-44"
        )}
      >
        <img
          src={darkLogo}
          alt="MirrorDrive"
          className={cn(
            "block h-full max-w-none object-contain object-left transition-smooth dark:hidden",
            compact ? "w-36" : "w-full"
          )}
        />
        <img
          src={lightLogo}
          alt="MirrorDrive"
          className={cn(
            "hidden h-full max-w-none object-contain object-left transition-smooth dark:block",
            compact ? "w-36" : "w-full"
          )}
        />
      </span>
    </Link>
  );
};
