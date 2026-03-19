import * as React from "react";
import { CheckCircle2, XCircle, Info, AlertTriangle } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { StatusVariant } from "@/types/atoms";

export type { StatusVariant };

const statusVariants = cva(
  "inline-flex items-center gap-2 rounded-full px-3 py-1 text-caption font-medium",
  {
    variants: {
      variant: {
        success: "bg-success/10 text-success",
        error:   "bg-danger/10  text-danger",
        info:    "bg-info/10    text-info",
        warning: "bg-warning/10 text-warning",
      } satisfies Record<StatusVariant, string>,
    },
    defaultVariants: { variant: "success" },
  }
);

const ICONS: Record<StatusVariant, React.ElementType> = {
  success: CheckCircle2,
  error:   XCircle,
  info:    Info,
  warning: AlertTriangle,
};

export interface StatusTextProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof statusVariants> {
  variant?: StatusVariant;
  showIcon?: boolean;
}

export const StatusText = React.forwardRef<HTMLParagraphElement, StatusTextProps>(
  ({ className, variant = "success", showIcon = true, children, ...props }, ref) => {
    const Icon = ICONS[variant];
    return (
      <p
        ref={ref}
        className={cn(statusVariants({ variant, className }))}
        role="status"
        {...props}
      >
        {showIcon && <Icon size={14} aria-hidden="true" />}
        {children}
      </p>
    );
  }
);
StatusText.displayName = "StatusText";
