import * as React from "react";
import { cn } from "@/lib/utils";
import { ProgressBar }  from "@/components/molecules/ProgressBar/ProgressBar";
import { RewardItem }   from "@/components/molecules/RewardItem/RewardItem";
import type { Reward }  from "@/types/molecules";
import type { RewardVariant } from "@/components/molecules/RewardItem/RewardItem";

/* ------------------------------------------------------------------
   Props
   ------------------------------------------------------------------ */
export interface RewardListProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 報酬データ一覧 */
  rewards: Reward[];
  /** 現在のスタンプ取得数 */
  currentStamps: number;
  /** スタンプ合計数 */
  totalStamps: number;
  /** データ読み込み中 */
  loading?: boolean;
  /**
   * 受取済みの報酬ID一覧
   * ここに含まれる報酬は "claimed" として表示
   */
  claimedIds?: string[];
  /** 報酬タップ時のコールバック（unlocked 状態の報酬のみ反応） */
  onRewardClick?: (reward: Reward) => void;
  /** セクションタイトル */
  title?: string;
}

/* ------------------------------------------------------------------
   Helper: reward の variant を決定
   ------------------------------------------------------------------ */
function resolveVariant(
  reward: Reward,
  currentStamps: number,
  claimedIds: string[]
): RewardVariant {
  if (claimedIds.includes(reward.id)) return "claimed";
  if (currentStamps >= reward.requiredStamps) return "unlocked";
  return "locked";
}

/* ------------------------------------------------------------------
   Empty / Loading state
   ------------------------------------------------------------------ */
function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-2 py-10 text-center">
      <p className="text-body-strong text-text-sub">報酬がありません</p>
      <p className="text-caption text-text-muted">スタンプを集めると報酬が追加されます</p>
    </div>
  );
}

function RewardSkeleton() {
  return (
    <div className="flex items-center gap-3 p-3 rounded-md bg-bg-surface shadow-sm animate-pulse">
      <div className="h-14 w-14 rounded-md bg-border shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-border rounded w-3/4" />
        <div className="h-3 bg-border rounded w-1/2" />
        <div className="h-3 bg-border rounded w-1/3" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Component
   ------------------------------------------------------------------ */
export const RewardList = React.forwardRef<HTMLDivElement, RewardListProps>(
  (
    {
      rewards,
      currentStamps,
      totalStamps,
      claimedIds = [],
      onRewardClick,
      title = "獲得できるご褒美",
      loading = false,
      className,
      ...props
    },
    ref
  ) => {
    const isComplete = currentStamps >= totalStamps;

    /* 次のマイルストーン（最小の未達成報酬） */
    const nextMilestone = rewards
      .filter((r) => r.requiredStamps > currentStamps)
      .sort((a, b) => a.requiredStamps - b.requiredStamps)[0];

    const remaining = nextMilestone
      ? nextMilestone.requiredStamps - currentStamps
      : 0;

    const helperText = isComplete
      ? "全スタンプ達成！ご褒美を受け取ってください 🎉"
      : nextMilestone
      ? `あと${remaining}つで「${nextMilestone.title}」を獲得！`
      : undefined;

    return (
      <div
        ref={ref}
        className={cn("flex flex-col gap-4", className)}
        {...props}
      >
        {/* ── スタンプ達成状況 ── */}
        <section
          className="p-4 bg-bg-surface rounded-lg shadow-sm"
          aria-label="スタンプ達成状況"
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-body-strong font-bold text-text-main">
              スタンプ達成状況
            </h2>
            <span
              className="text-body-strong font-bold text-accent tabular-nums"
              aria-label={`${currentStamps}/${totalStamps}`}
            >
              {currentStamps}
              <span className="text-caption font-normal text-text-muted">
                {" "}/ {totalStamps}
              </span>
            </span>
          </div>

          <ProgressBar
            value={currentStamps}
            max={totalStamps}
            color={isComplete ? "success" : "primary"}
            barHeight="lg"
            helperText={helperText}
          />
        </section>

        {/* ── 報酬リスト ── */}
        <section aria-label={title}>
          <h2 className="text-body-strong font-bold text-text-main mb-3">
            {title}
          </h2>

          {loading ? (
            <div className="flex flex-col gap-3" aria-busy="true" aria-label="報酬読み込み中">
              {[1, 2, 3].map((n) => <RewardSkeleton key={n} />)}
            </div>
          ) : rewards.length === 0 ? (
            <EmptyState />
          ) : (
            <ul className="flex flex-col gap-3 list-none p-0 m-0" role="list">
              {rewards.map((reward) => {
                const variant = resolveVariant(
                  reward,
                  currentStamps,
                  claimedIds
                );
                return (
                  <li key={reward.id}>
                    <RewardItem
                      reward={reward}
                      variant={variant}
                      currentStamps={currentStamps}
                      onClick={
                        variant === "unlocked" && onRewardClick
                          ? () => onRewardClick(reward)
                          : undefined
                      }
                    />
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    );
  }
);
RewardList.displayName = "RewardList";
