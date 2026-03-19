import * as React from "react";
import { MapPin, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/atoms/Badge/Badge";
import type { Spot } from "@/types/molecules";

/* ------------------------------------------------------------------
   Props
   ------------------------------------------------------------------ */
export interface SpotCardProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "id"> {
  /** スポットデータ */
  spot: Spot;
  /**
   * カードの表示スタイル
   * - compact  … 画像なし・1行（検索結果・リスト用）
   * - standard … サムネイル付き（近くのスポット一覧用）
   * - featured … 大きめ・チェックイン画面用
   */
  variant?: "compact" | "standard" | "featured";
  /** クリック可能か（false のとき静的表示） */
  interactive?: boolean;
  /** カスタムバッジラベル（省略時は未訪問/訪問済みを自動表示） */
  badgeLabel?: string;
}

/* ------------------------------------------------------------------
   Component
   ------------------------------------------------------------------ */
export const SpotCard = React.forwardRef<HTMLButtonElement, SpotCardProps>(
  (
    {
      spot,
      variant = "standard",
      interactive = true,
      badgeLabel,
      className,
      onClick,
      ...props
    },
    ref
  ) => {
    const Comp = interactive ? "button" : "div";
    const compProps = interactive
      ? { ref, onClick, type: "button" as const, ...props }
      : {};

    const badge = badgeLabel ?? (spot.visited ? "訪問済み" : "未訪問");
    const badgeVariant = spot.visited ? "success" : "outline";

    /* ---- featured / standard ---- */
    if (variant === "featured" || variant === "standard") {
      return (
        <Comp
          {...(compProps as never)}
          className={cn(
            "w-full flex items-center gap-3 p-3 rounded-md bg-bg-surface shadow-sm",
            "text-left transition-colors duration-150",
            interactive && "hover:bg-bg-base active:bg-bg-base cursor-pointer",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info focus-visible:ring-offset-2",
            className
          )}
        >
          {/* サムネイル */}
          <div
            className={cn(
              "shrink-0 rounded-sm overflow-hidden bg-border",
              variant === "featured" ? "h-14 w-14" : "h-12 w-12"
            )}
          >
            {spot.imageUrl ? (
              <img
                src={spot.imageUrl}
                alt={spot.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center bg-primary-light">
                <MapPin size={20} className="text-primary" aria-hidden="true" />
              </div>
            )}
          </div>

          {/* テキスト */}
          <div className="flex-1 min-w-0">
            <p className="text-body-strong text-text-main truncate">{spot.name}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin size={12} className="text-text-muted shrink-0" aria-hidden="true" />
              <span className="text-caption text-text-sub truncate">
                {spot.area}
                {spot.distance && ` · ${spot.distance}`}
              </span>
            </div>
            {!spot.visited && (
              <span className="text-caption text-text-muted mt-0.5 block">未訪問</span>
            )}
          </div>

          {/* Badge / Chevron */}
          <div className="shrink-0 flex items-center gap-2">
            {spot.visited && (
              <Badge variant={badgeVariant}>{badge}</Badge>
            )}
            {interactive && (
              <ChevronRight size={16} className="text-text-muted" aria-hidden="true" />
            )}
          </div>
        </Comp>
      );
    }

    /* ---- compact ---- */
    return (
      <Comp
        {...(compProps as never)}
        className={cn(
          "w-full flex items-center gap-2.5 px-3 py-3 rounded-md bg-bg-surface shadow-sm",
          "text-left transition-colors duration-150",
          interactive && "hover:bg-bg-base active:bg-bg-base cursor-pointer",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info focus-visible:ring-offset-2",
          className
        )}
      >
        <MapPin size={16} className="text-primary shrink-0" aria-hidden="true" />
        <div className="flex-1 min-w-0">
          <p className="text-body-strong text-text-main truncate">{spot.name}</p>
          <p className="text-caption text-text-sub truncate">{spot.area}</p>
        </div>
        {interactive && (
          <ChevronRight size={16} className="text-text-muted shrink-0" aria-hidden="true" />
        )}
      </Comp>
    );
  }
);
SpotCard.displayName = "SpotCard";
