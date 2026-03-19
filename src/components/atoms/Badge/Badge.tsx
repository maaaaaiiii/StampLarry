import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { BadgeVariant } from "@/types/atoms";

export type { BadgeVariant };

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full font-medium text-caption px-2 h-5 min-w-[20px]",
  {
    variants: {
      variant: {
        primary: "bg-primary text-white",
        accent:  "bg-accent   text-white",
        success: "bg-success  text-white",
        warning: "bg-warning  text-white",
        danger:  "bg-danger   text-white",
        outline: "bg-transparent border border-border text-text-sub",
      } satisfies Record<BadgeVariant, string>,
    },
    defaultVariants: { variant: "primary" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  variant?: BadgeVariant;
  /** 数値を渡すと aria-label に「N件」を付与する */
  count?: number;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, count, children, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(badgeVariants({ variant, className }))}
      aria-label={count !== undefined ? `${count}件` : undefined}
      {...props}
    >
      {count !== undefined ? count : children}
    </span>
  )
);
Badge.displayName = "Badge";
