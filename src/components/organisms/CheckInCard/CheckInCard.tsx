import * as React from "react";
import { MapPin, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button }   from "@/components/atoms/Button/Button";
import { SpotCard } from "@/components/molecules/SpotCard/SpotCard";
import { StampRow } from "@/components/molecules/StampRow/StampRow";
import type { Spot } from "@/types/molecules";

/* ------------------------------------------------------------------
   Props
   ------------------------------------------------------------------ */
export interface CheckInCardProps extends React.HTMLAttributes<HTMLDivElement> {
  nearbySpot?: Spot;
  stampCurrent: number;
  stampTotal: number;
  onCheckIn?: () => void;
  loading?: boolean;
  /** GPS 検出中フラグ（スポット表示をスケルトンにする） */
  detecting?: boolean;
  /** スタンププレビュー表示数（デフォルト 5） */
  previewStamps?: number;
}

/* ------------------------------------------------------------------
   GPS 検出中スケルトン
   ------------------------------------------------------------------ */
function DetectingSkeleton() {
  return (
    <div className="flex items-center gap-3 px-3 py-3 rounded-sm bg-bg-base animate-pulse">
      <div className="h-5 w-5 rounded-full bg-border shrink-0" />
      <div className="flex-1 space-y-1.5">
        <div className="h-4 bg-border rounded w-2/3" />
        <div className="h-3 bg-border rounded w-1/3" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Component
   ------------------------------------------------------------------ */
export const CheckInCard = React.forwardRef<HTMLDivElement, CheckInCardProps>(
  (
    {
      nearbySpot,
      stampCurrent,
      stampTotal,
      onCheckIn,
      loading    = false,
      detecting  = false,
      previewStamps = 5,
      className,
      ...props
    },
    ref
  ) => {
    const hasSpot    = !!nearbySpot;
    const isComplete = stampCurrent >= stampTotal;

    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col gap-4 p-4 bg-bg-surface rounded-xl shadow-sm",
          className
        )}
        {...props}
      >
        {/* ── 近くのスポット ── */}
        <section aria-label="近くのスポット">
          <p className="text-caption font-medium text-text-sub mb-2">近くのスポット</p>

          {detecting ? (
            <DetectingSkeleton />
          ) : hasSpot ? (
            <SpotCard spot={nearbySpot} variant="compact" interactive={false} />
          ) : (
            <div className="flex items-center gap-2 px-3 py-3 rounded-sm bg-bg-base border border-dashed border-border">
              <MapPin size={15} className="text-text-muted shrink-0" aria-hidden="true" />
              <p className="text-caption text-text-muted">
                近くにチェックイン可能なスポットがありません
              </p>
            </div>
          )}
        </section>

        {/* ── チェックインボタン ── */}
        <Button
          variant="primary"
          size="lg"
          fullWidth
          icon={
            loading ? (
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
            ) : (
              <MapPin size={18} aria-hidden="true" />
            )
          }
          loading={false}          /* spinner は icon 側で制御 */
          disabled={detecting || !hasSpot || isComplete || loading}
          onClick={onCheckIn}
          aria-label={
            isComplete   ? "全スタンプ達成済み"
            : detecting  ? "GPS検出中"
            : hasSpot    ? `${nearbySpot.name}にチェックイン`
            :              "近くにスポットがありません"
          }
        >
          {isComplete
            ? "全スタンプ達成！"
            : detecting
            ? "スポットを検索中..."
            : "チェックイン"}
        </Button>

        {/* ── あなたのスタンプ（プレビュー） ── */}
        <section aria-label="スタンプ取得状況">
          <p className="text-caption font-medium text-text-sub mb-2">あなたのスタンプ</p>
          <StampRow
            current={stampCurrent}
            total={stampTotal}
            stampSize="md"
            maxDisplay={previewStamps}
            showProgress
            showCount
          />
        </section>
      </div>
    );
  }
);
CheckInCard.displayName = "CheckInCard";
