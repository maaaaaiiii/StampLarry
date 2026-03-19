import * as React from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Input
   ------------------------------------------------------------------ */
export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /** ラベルテキスト */
  label?: string;
  /** ヘルパーテキスト（エラー時はエラーメッセージ） */
  helperText?: string;
  /** エラー状態 */
  error?: boolean;
  /** 先頭アイコン */
  leadingIcon?: React.ReactNode;
  /** 末尾アイコン */
  trailingIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      helperText,
      error = false,
      leadingIcon,
      trailingIcon,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const inputId = id ?? React.useId();
    const helperId = `${inputId}-helper`;

    return (
      <div className="flex flex-col gap-1 w-full">
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="text-caption font-medium text-text-sub"
          >
            {label}
          </label>
        )}

        {/* Input wrapper */}
        <div className="relative flex items-center">
          {leadingIcon && (
            <span
              className="absolute left-3 text-text-muted pointer-events-none"
              aria-hidden="true"
            >
              {leadingIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            aria-invalid={error}
            aria-describedby={helperText ? helperId : undefined}
            className={cn(
              // base
              "w-full h-11 rounded-sm border bg-bg-surface",
              "text-body text-text-main placeholder:text-text-muted",
              "transition-colors duration-150",
              "focus:outline-none focus:ring-2 focus:ring-info focus:ring-offset-0 focus:border-info",
              "disabled:opacity-40 disabled:cursor-not-allowed",
              // padding
              leadingIcon  ? "pl-10 pr-4" : "px-4",
              trailingIcon ? "pr-10"      : "",
              // state
              error
                ? "border-danger focus:ring-danger"
                : "border-border hover:border-text-muted",
              className
            )}
            {...props}
          />

          {trailingIcon && (
            <span
              className="absolute right-3 text-text-muted pointer-events-none"
              aria-hidden="true"
            >
              {trailingIcon}
            </span>
          )}
        </div>

        {/* Helper / Error text */}
        {helperText && (
          <p
            id={helperId}
            className={cn(
              "text-caption",
              error ? "text-danger" : "text-text-muted"
            )}
            role={error ? "alert" : undefined}
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
