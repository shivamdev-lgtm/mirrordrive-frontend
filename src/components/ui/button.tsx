import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium button-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-lift hover:bg-[hsl(var(--primary-hover))] hover:shadow-[0_16px_38px_hsl(var(--primary-hover)/0.22)]",
        destructive:
          "bg-error-muted text-error hover:bg-destructive/20 hover:text-destructive-foreground",
        outline:
          "border border-border-default bg-surface-2 text-foreground hover:bg-surface-3 dark:hover:!border-white dark:hover:!bg-white dark:hover:!text-black",
        secondary:
          "border border-border-default bg-surface-3 text-foreground hover:bg-surface-4 dark:hover:!border-white dark:hover:!bg-white dark:hover:!text-black",
        ghost:
          "text-text-secondary hover:bg-surface-2 hover:text-foreground dark:hover:!bg-white dark:hover:!text-black",
        link: "h-auto px-0 text-primary underline-offset-4 hover:underline",
        premium:
          "bg-primary text-primary-foreground shadow-lift hover:bg-[hsl(var(--primary-hover))] hover:shadow-[0_16px_38px_hsl(var(--primary-hover)/0.22)]",
        glass:
          "border border-border-default bg-surface-2 text-foreground hover:bg-surface-3 dark:hover:!border-white dark:hover:!bg-white dark:hover:!text-black",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-10 px-5",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
