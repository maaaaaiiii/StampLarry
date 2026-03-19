import * as React from "react";
import { cn } from "@/lib/utils";
import { StampCircle } from "@/components/atoms/StampCircle/StampCircle";
import { ProgressBar }  from "@/components/molecules/ProgressBar/ProgressBar";
import type { StampSize } from "@/types/atoms";

/* ------------------------------------------------------------------
   Props
   ------------------------------------------------------------------ */
export interface StampGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** スタンプラリー名 */
  rallyName: string;
  /** 取得済みスタンプ数 */
  current: number;
  /** 合計スタンプ数 */
  total: number;
  /**
   * グリッドの列数
   * @default 4
   */
  columns?: 3 | 4;
  /** StampCircle のサイズ */
  stampSize?: StampSize;
  /**
   * 次の報酬に必要なスタンプ数
   * 指定するとプログレスバー下に「あとN個で〇〇」メッセージを表示
   */
  nextMilestone?: number;
  /** 次の報酬ラベル（nextMilestone と合わせて使用） */
  nextRewardLabel?: string;
}

/* ------------------------------------------------------------------
   Helper: スタンプ状態を決定
   ------------------------------------------------------------------ */
function resolveState(
  index: number,
  current: number
): "acquired" | "next" | "empty" {
  if (index < current)   return "acquired";
  if (index === current) return "next";
  return "empty";
}

/* ------------------------------------------------------------------
   Component
   ------------------------------------------------------------------ */
export const StampGrid = React.forwardRef<HTMLDivElement, StampGridProps>(
  (
    {
      rallyName,
      current,
      total,
      columns = 4,
      stampSize = "md",
      nextMilestone,
      nextRewardLabel,
      className,
      ...props
    },
    ref
  ) => {
    const isComplete = current >= total;

    /* 次の報酬まであと何個 */
    const remaining =
      nextMilestone !== undefined
        ? Math.max(nextMilestone - current, 0)
        : undefined;

    const helperText = (() => {
      if (isComplete) return "全スタンプ達成！おめでとうございます 🎉";
      if (remaining === 0 && nextRewardLabel)
        return `${nextRewardLabel}を受け取れます！`;
      if (remaining !== undefined && nextRewardLabel)
        return `あと${remaining}つで「${nextRewardLabel}」を獲得！`;
      return undefined;
    })();

    return (
      <div
        ref={ref}
        className={cn("flex flex-col gap-4 p-4 bg-bg-surface rounded-lg shadow-sm", className)}
        {...props}
      >
        {/* ヘッダー行 */}
        <div className="flex items-center justify-between">
          <h2 className="text-body-strong font-bold text-text-main">
            {rallyName}
          </h2>
          <span
            className="text-body-strong font-bold text-accent tabular-nums"
            aria-label={`スタンプ ${current}/${total}`}
          >
            {current}
            <span className="text-caption font-normal text-text-muted">
              {" "}/ {total}
            </span>
          </span>
        </div>

        {/* スタンプグリッド */}
        <div
          role="group"
          aria-label={`${rallyName} スタンプ一覧`}
          className={cn(
            "grid gap-2",
            columns === 4 ? "grid-cols-4" : "grid-cols-3"
          )}
        >
          {Array.from({ length: total }, (_, i) => (
            <div key={i} className="flex justify-center py-1">
              <StampCircle
                number={i + 1}
                state={resolveState(i, current)}
                size={stampSize}
              />
            </div>
          ))}
        </div>

        {/* プログレスバー */}
        <ProgressBar
          value={current}
          max={total}
          color={isComplete ? "success" : "primary"}
          barHeight="md"
          helperText={helperText}
        />
      </div>
    );
  }
);
StampGrid.displayName = "StampGrid";
