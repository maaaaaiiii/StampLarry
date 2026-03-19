import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { ButtonVariant, ButtonSize } from "@/types/atoms";

export type { ButtonVariant, ButtonSize };

/* ------------------------------------------------------------------
   Variants
   ------------------------------------------------------------------ */
const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "font-sans font-semibold rounded-md",
    "transition-colors duration-150",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-40",
    "select-none",
  ],
  {
    variants: {
      variant: {
        primary:   "bg-primary text-white hover:bg-primary-hover active:bg-primary-hover",
        secondary: "bg-primary-light text-primary border-[1.5px] border-solid border-primary hover:bg-primary/10 active:bg-primary/20",
        ghost:     "bg-transparent text-primary hover:bg-primary-light active:bg-primary/10",
        danger:    "bg-danger text-white hover:bg-red-700 active:bg-red-800",
      } satisfies Record<ButtonVariant, string>,
      size: {
        sm: "h-8  px-3 text-caption",
        md: "h-12 px-6 text-btn",
        lg: "h-14 px-6 text-btn",
      } satisfies Record<ButtonSize, string>,
      fullWidth: {
        true:  "w-full",
        false: "",
      },
    },
    defaultVariants: {
      variant:   "primary",
      size:      "md",
      fullWidth: false,
    },
  }
);

/* ------------------------------------------------------------------
   Props
   ------------------------------------------------------------------ */
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** variant の型を明示的に上書き */
  variant?: ButtonVariant;
  /** size の型を明示的に上書き */
  size?: ButtonSize;
  /** Radix Slot として描画する */
  asChild?: boolean;
  /** ボタン先頭のアイコン */
  icon?: React.ReactNode;
  /** ローディング状態（spinner 表示 + disabled） */
  loading?: boolean;
}

/* ------------------------------------------------------------------
   Component
   ------------------------------------------------------------------ */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      asChild = false,
      icon,
      loading = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, fullWidth, className }))}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {loading ? (
          <span
            className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"
            aria-hidden="true"
          />
        ) : (
          icon && (
            <span className="shrink-0" aria-hidden="true">
              {icon}
            </span>
          )
        )}
        {children}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
