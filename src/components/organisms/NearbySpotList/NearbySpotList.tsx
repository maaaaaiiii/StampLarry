import * as React from "react";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { SpotCard } from "@/components/molecules/SpotCard/SpotCard";
import type { Spot } from "@/types/molecules";

/* ------------------------------------------------------------------
   Props
   ------------------------------------------------------------------ */
export interface NearbySpotListProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** 表示するスポット一覧 */
  spots: Spot[];
  /** セクションタイトル */
  title?: string;
  /**
   * 表示する最大件数
   * @default 3
   */
  maxDisplay?: number;
  /** スポットカード押下コールバック */
  onSpotClick?: (spot: Spot) => void;
  /**
   * 「すべて見る」テキストと押下コールバック
   * maxDisplay で切り詰める場合に表示
   */
  onViewAll?: () => void;
  /** ローディング状態（スケルトン表示） */
  loading?: boolean;
}

/* ------------------------------------------------------------------
   Skeleton（ローディング用）
   ------------------------------------------------------------------ */
function SkeletonCard() {
  return (
    <div className="flex items-center gap-3 p-3 rounded-md bg-bg-surface shadow-sm animate-pulse">
      <div className="h-12 w-12 rounded-sm bg-border shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-border rounded w-3/4" />
        <div className="h-3 bg-border rounded w-1/2" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Empty state
   ------------------------------------------------------------------ */
function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-2 py-8 text-center">
      <div className="h-12 w-12 rounded-full bg-border flex items-center justify-center">
        <MapPin size={22} className="text-text-muted" aria-hidden="true" />
      </div>
      <p className="text-body-strong text-text-sub">近くにスポットがありません</p>
      <p className="text-caption text-text-muted">
        少し移動すると新しいスポットが見つかるかもしれません
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------
   Component
   ------------------------------------------------------------------ */
export const NearbySpotList = React.forwardRef<
  HTMLDivElement,
  NearbySpotListProps
>(
  (
    {
      spots,
      title = "近くのスポット",
      maxDisplay = 3,
      onSpotClick,
      onViewAll,
      loading = false,
      className,
      ...props
    },
    ref
  ) => {
    const visibleSpots = spots.slice(0, maxDisplay);
    const hasMore      = spots.length > maxDisplay;

    return (
      <div
        ref={ref}
        className={cn("flex flex-col gap-3", className)}
        {...props}
      >
        {/* ヘッダー */}
        <div className="flex items-center justify-between">
          <h2 className="text-body-strong font-bold text-text-main">
            {title}
          </h2>
          {(hasMore || onViewAll) && onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className={cn(
                "text-caption font-medium text-primary",
                "hover:opacity-70 transition-opacity",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info rounded-sm"
              )}
            >
              すべて見る
            </button>
          )}
        </div>

        {/* コンテンツ */}
        {loading ? (
          /* スケルトン */
          <div className="flex flex-col gap-3" aria-busy="true" aria-label="スポット読み込み中">
            {Array.from({ length: maxDisplay }, (_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : visibleSpots.length === 0 ? (
          <EmptyState />
        ) : (
          /* スポット一覧 */
          <ul className="flex flex-col gap-3 list-none p-0 m-0" role="list">
            {visibleSpots.map((spot) => (
              <li key={spot.id}>
                <SpotCard
                  spot={spot}
                  variant="standard"
                  interactive={!!onSpotClick}
                  onClick={onSpotClick ? () => onSpotClick(spot) : undefined}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
);
NearbySpotList.displayName = "NearbySpotList";
