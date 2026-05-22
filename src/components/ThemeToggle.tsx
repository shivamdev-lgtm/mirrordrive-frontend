import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";
import { useEffect, useState, type MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type ViewTransition = {
  ready: Promise<void>;
  finished: Promise<void>;
  updateCallbackDone: Promise<void>;
  skipTransition: () => void;
};

type ViewTransitionDocument = Document & {
  startViewTransition?: (
    callback: () => void | Promise<void>
  ) => ViewTransition;
};

const getRevealMetrics = (button: HTMLButtonElement, event: MouseEvent) => {
  const rect = button.getBoundingClientRect();
  const x = event.clientX || rect.left + rect.width / 2;
  const y = event.clientY || rect.top + rect.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  return { x, y, radius };
};

const applyThemeClass = (theme: "dark" | "light") => {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.style.colorScheme = theme;
};

export const ThemeToggle = ({
  className,
  withTooltip = true,
}: {
  className?: string;
  withTooltip?: boolean;
}) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : true;
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  const handleToggle = (event: MouseEvent<HTMLButtonElement>) => {
    const nextTheme = isDark ? "light" : "dark";
    const root = document.documentElement;
    const { x, y, radius } = getRevealMetrics(event.currentTarget, event);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const transitionDocument = document as ViewTransitionDocument;

    root.style.setProperty("--theme-transition-x", `${x}px`);
    root.style.setProperty("--theme-transition-y", `${y}px`);
    root.style.setProperty("--theme-transition-radius", `${radius}px`);
    root.dataset.themeTarget = nextTheme;

    if (!transitionDocument.startViewTransition || prefersReducedMotion) {
      root.classList.add("theme-transition-fallback");
      setTheme(nextTheme);
      applyThemeClass(nextTheme);
      window.setTimeout(() => {
        root.classList.remove("theme-transition-fallback");
        root.removeAttribute("data-theme-target");
      }, 280);
      return;
    }

    root.classList.add("theme-transitioning");

    const transition = transitionDocument.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
        applyThemeClass(nextTheme);
      });
    });

    transition.finished.finally(() => {
      root.classList.remove("theme-transitioning");
      root.removeAttribute("data-theme-target");
    });
  };

  const button = (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn(
        "relative isolate overflow-hidden hover:bg-primary/10 hover:text-primary",
        className
      )}
      aria-label={label}
      aria-pressed={isDark}
      onClick={handleToggle}
    >
      <span className="relative flex h-4 w-4 items-center justify-center">
        <Sun
          className={cn(
            "absolute h-4 w-4 transition-smooth",
            isDark
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-50 opacity-0"
          )}
        />
        <Moon
          className={cn(
            "absolute h-4 w-4 transition-smooth",
            isDark
              ? "rotate-90 scale-50 opacity-0"
              : "rotate-0 scale-100 opacity-100"
          )}
        />
      </span>
    </Button>
  );

  if (!withTooltip) return button;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
};
