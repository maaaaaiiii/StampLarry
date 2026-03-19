import * as React from "react";
import { cn } from "@/lib/utils";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, required, children, ...props }, ref) => (
    <label
      ref={ref}
      className={cn("text-caption font-medium text-text-sub inline-flex items-center gap-1", className)}
      {...props}
    >
      {children}
      {required && (
        <span className="text-danger text-caption" aria-hidden="true">*</span>
      )}
    </label>
  )
);
Label.displayName = "Label";
