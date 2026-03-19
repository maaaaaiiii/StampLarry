import * as React from "react";
import { CheckCircle2, XCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastVariant = "success" | "error";

export interface ToastProps {
  message: string;
  variant?: ToastVariant;
  onClose?: () => void;
  /** 自動消去するまでの ms（0 = 手動のみ） */
  duration?: number;
}

export function Toast({
  message,
  variant = "success",
  onClose,
  duration = 3000,
}: ToastProps) {
  React.useEffect(() => {
    if (!duration || !onClose) return;
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [duration, onClose]);

  const Icon = variant === "success" ? CheckCircle2 : XCircle;

  return (
    <div
      role="alert"
      aria-live="polite"
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-lg shadow-md",
        "text-caption font-medium",
        "animate-[slide-in-from-bottom-4_0.2s_ease-out]",
        variant === "success"
          ? "bg-success text-white"
          : "bg-danger text-white"
      )}
    >
      <Icon size={18} aria-hidden="true" className="shrink-0" />
      <span className="flex-1">{message}</span>
      {onClose && (
        <button
          type="button"
          aria-label="通知を閉じる"
          onClick={onClose}
          className="shrink-0 opacity-80 hover:opacity-100 transition-opacity"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
Toast.displayName = "Toast";
