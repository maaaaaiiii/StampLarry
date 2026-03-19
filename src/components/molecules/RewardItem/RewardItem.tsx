import * as React from "react";
import { Lock, Gift, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Reward } from "@/types/molecules";

/* ------------------------------------------------------------------
   型
   ------------------------------------------------------------------ */
/** 報酬の達成・受取状態 */
export type RewardVariant = "locked" | "unlocked" | "claimed";

export interface RewardItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "id"> {
  /** 報酬データ */
  reward: Reward;
  /**
   * 状態バリアント
   * - locked   … スタンプ不足（グレーアウト）
   * - unlocked … 達成済み・未受取（強調表示）
   * - claimed  … 受取済み（薄いチェックマーク表示）
   */
  variant?: RewardVariant;
  /** 現在のスタンプ数（残り数の計算に使用） */
  currentStamps?: number;
  /** タップ時コールバック（親側でハンドリング） */
  onClick?: () => void;
}

/* ------------------------------------------------------------------
   サブコンポーネント: 状態アイコン
   ------------------------------------------------------------------ */
function StateIcon({ variant }: { variant: RewardVariant }) {
  if (variant === "claimed") {
    return (
      <CheckCircle2
        size={18}
        className="text-success shrink-0"
        aria-hidden="true"
      />
    );
  }
  if (variant === "locked") {
    return (
      <Lock size={16} className="text-text-muted shrink-0" aria-hidden="true" />
    );
  }
  // unlocked
  return (
    <Gift size={16} className="text-accent shrink-0" aria-hidden="true" />
  );
}

/* ------------------------------------------------------------------
   サブコンポーネント: 残りスタンプ表示
   ------------------------------------------------------------------ */
function StampHint({
  variant,
  reward,
  currentStamps,
}: {
  variant: RewardVariant;
  reward: Reward;
  currentStamps: number;
}) {
  if (variant === "claimed") {
    return (
      <span className="text-caption text-success font-medium">受取済み</span>
    );
  }
  if (variant === "unlocked") {
    return (
      <span className="text-caption text-accent font-medium">受取可能！</span>
    );
  }
  const remaining = Math.max(reward.requiredStamps - currentStamps, 0);
  return (
    <span className="text-caption text-text-muted">
      あと{remaining}つ
    </span>
  );
}

/* ------------------------------------------------------------------
   メインコンポーネント
   ------------------------------------------------------------------ */
export const RewardItem = React.forwardRef<HTMLDivElement, RewardItemProps>(
  (
    {
      reward,
      variant = "locked",
      currentStamps = 0,
      onClick,
      className,
      ...props
    },
    ref
  ) => {
    const isInteractive = !!onClick;
    const isLocked      = variant === "locked";

    // サムネイル: 画像があれば表示（locked はグレースケール）、なければギフトアイコン
    const thumbnail = (
      <div
        className={cn(
          "shrink-0 h-14 w-14 rounded-md overflow-hidden",
          "flex items-center justify-center",
          !reward.imageUrl && (isLocked ? "bg-border" : "bg-primary-light")
        )}
      >
        {reward.imageUrl ? (
          <img
            src={reward.imageUrl}
            alt=""
            className={cn(
              "h-full w-full object-cover transition-all duration-300",
              isLocked && "grayscale opacity-50"
            )}
          />
        ) : (
          <Gift
            size={24}
            className={isLocked ? "text-text-muted" : "text-primary"}
            aria-hidden="true"
          />
        )}
      </div>
    );

    return (
      <div
        ref={ref}
        role={isInteractive ? "button" : undefined}
        tabIndex={isInteractive ? 0 : undefined}
        aria-disabled={isLocked}
        aria-label={`${reward.title}${isLocked ? "（未達成）" : variant === "claimed" ? "（受取済み）" : "（受取可能）"}`}
        onClick={isInteractive && !isLocked ? onClick : undefined}
        onKeyDown={
          isInteractive && !isLocked
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onClick?.();
                }
              }
            : undefined
        }
        className={cn(
          // ベース
          "flex items-center gap-3 p-3 rounded-md bg-bg-surface",
          // shadow はunlocked時のみ強調
          variant === "unlocked" ? "shadow-md ring-1 ring-accent/20" : "shadow-sm",
          // ロック中の全体透過
          isLocked && "opacity-60",
          // インタラクティブ
          isInteractive && !isLocked && [
            "cursor-pointer",
            "hover:bg-bg-base transition-colors duration-150",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info focus-visible:ring-offset-2",
          ],
          className
        )}
        {...props}
      >
        {/* サムネイル */}
        {thumbnail}

        {/* テキスト群 */}
        <div className="flex-1 min-w-0">
          <p
            className={cn(
              "text-body-strong truncate",
              isLocked ? "text-text-sub" : "text-text-main"
            )}
          >
            {reward.title}
          </p>

          {/* 必要スタンプ数 */}
          <p className="text-caption text-text-muted mt-0.5">
            {reward.requiredStamps}スタンプで獲得
          </p>

          {/* 残り数ヒント / ステータス */}
          <div className="flex items-center gap-1 mt-1">
            <StateIcon variant={variant} />
            <StampHint
              variant={variant}
              reward={reward}
              currentStamps={currentStamps}
            />
          </div>
        </div>

        {/* 残り個数バッジ（数量限定報酬） */}
        {reward.remaining !== undefined && variant !== "claimed" && (
          <span
            className={cn(
              "shrink-0 text-caption px-2 py-0.5 rounded-full border",
              isLocked
                ? "border-border text-text-muted"
                : "border-accent/40 text-accent"
            )}
            aria-label={`残り${reward.remaining}個`}
          >
            残り{reward.remaining}
          </span>
        )}
      </div>
    );
  }
);
RewardItem.displayName = "RewardItem";
