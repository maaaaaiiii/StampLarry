import * as React from "react";
import { cn } from "@/lib/utils";
import { StampCircle } from "@/components/atoms/StampCircle/StampCircle";
import { ProgressBar } from "@/components/molecules/ProgressBar/ProgressBar";
import type { StampState, StampSize } from "@/types/atoms";

/* ------------------------------------------------------------------
   Props
   ------------------------------------------------------------------ */
export interface StampRowProps extends React.HTMLAttributes<HTMLDivElement> {
  current: number;
  total: number;
  stampSize?: StampSize;
  showProgress?: boolean;
  showCount?: boolean;
  /**
   * 表示するスタンプの最大数
   * 省略時は total 全件表示。
   * 例: maxDisplay=5 → 5個まで表示 + 「+N」テキスト
   */
  maxDisplay?: number;
}

function resolveStampState(index: number, current: number): StampState {
  if (index < current)   return "acquired";
  if (index === current) return "next";
  return "empty";
}

/* ------------------------------------------------------------------
   Component
   ------------------------------------------------------------------ */
export const StampRow = React.forwardRef<HTMLDivElement, StampRowProps>(
  (
    {
      current,
      total,
      stampSize = "md",
      showProgress = true,
      showCount    = true,
      maxDisplay,
      className,
      ...props
    },
    ref
  ) => {
    const displayTotal  = maxDisplay ? Math.min(maxDisplay, total) : total;
    const hiddenCount   = total - displayTotal;

    return (
      <div ref={ref} className={cn("flex flex-col gap-2", className)} {...props}>
        {/* スタンプ列 */}
        <div
          className="flex items-center gap-2 flex-wrap"
          role="group"
          aria-label={`スタンプ ${current}/${total}`}
        >
          {Array.from({ length: displayTotal }, (_, i) => (
            <StampCircle
              key={i}
              number={i + 1}
              state={resolveStampState(i, current)}
              size={stampSize}
            />
          ))}
          {/* 省略バッジ */}
          {hiddenCount > 0 && (
            <span
              className="text-caption text-text-muted font-medium"
              aria-label={`他${hiddenCount}個`}
            >
              +{hiddenCount}
            </span>
          )}
        </div>

        {/* プログレスバー */}
        {showProgress && (
          <ProgressBar value={current} max={total} color="primary" barHeight="md" />
        )}

        {/* カウントテキスト */}
        {showCount && (
          <p className="text-caption text-text-muted">
            <span className="font-medium text-text-sub">{current}</span>
            {" / "}{total} スタンプ
          </p>
        )}
      </div>
    );
  }
);
StampRow.displayName = "StampRow";
