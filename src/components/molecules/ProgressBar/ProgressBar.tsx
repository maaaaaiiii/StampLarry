import * as React from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Props
   ------------------------------------------------------------------ */
export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 現在値 */
  value: number;
  /** 最大値 */
  max: number;
  /**
   * バーの色テーマ
   * - primary … グリーン（デフォルト）
   * - accent  … コーラル（スタンプ達成系）
   * - success … 緑（完了系）
   */
  color?: "primary" | "accent" | "success";
  /** バーの高さ */
  barHeight?: "sm" | "md" | "lg";
  /** 上部に「N / total」テキストを表示する */
  showLabel?: boolean;
  /** ラベル右寄せテキストを上書き（省略時は自動生成） */
  labelText?: string;
  /** バー下部に補足テキストを表示する */
  helperText?: string;
}

/* ------------------------------------------------------------------
   Component
   ------------------------------------------------------------------ */
const COLOR_CLASSES = {
  primary: "bg-primary",
  accent:  "bg-accent",
  success: "bg-success",
} as const;

const HEIGHT_CLASSES = {
  sm: "h-1",
  md: "h-1.5",
  lg: "h-2",
} as const;

export const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  (
    {
      value,
      max,
      color = "primary",
      barHeight = "md",
      showLabel = false,
      labelText,
      helperText,
      className,
      ...props
    },
    ref
  ) => {
    const safeValue = Math.min(Math.max(value, 0), max);
    const percent   = max > 0 ? Math.round((safeValue / max) * 100) : 0;
    const autoLabel = `${safeValue} / ${max}`;
    const displayLabel = labelText ?? autoLabel;

    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        {/* ラベル行 */}
        {showLabel && (
          <div className="flex justify-between items-center mb-1">
            <span className="text-caption text-text-sub">達成状況</span>
            <span className="text-caption font-medium text-accent">
              {displayLabel}
            </span>
          </div>
        )}

        {/* トラック */}
        <div
          role="progressbar"
          aria-valuenow={safeValue}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-label={`進捗 ${displayLabel}`}
          className={cn(
            "w-full rounded-full bg-border overflow-hidden",
            HEIGHT_CLASSES[barHeight]
          )}
        >
          {/* フィル */}
          <div
            className={cn(
              "h-full rounded-full transition-all duration-500 ease-out",
              COLOR_CLASSES[color]
            )}
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* ヘルパーテキスト */}
        {helperText && (
          <p className="mt-1 text-caption text-text-muted">{helperText}</p>
        )}
      </div>
    );
  }
);
ProgressBar.displayName = "ProgressBar";
