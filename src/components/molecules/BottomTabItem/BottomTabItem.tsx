import * as React from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   型
   ------------------------------------------------------------------ */
export interface BottomTabItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** タブのラベル */
  label: string;
  /** タブアイコン（lucide-react 等） */
  icon: React.ReactNode;
  /** アクティブ状態 */
  active?: boolean;
  /** 未読バッジ数（0 または undefined で非表示） */
  badge?: number;
}

/* ------------------------------------------------------------------
   Component
   ------------------------------------------------------------------ */
export const BottomTabItem = React.forwardRef<
  HTMLButtonElement,
  BottomTabItemProps
>(({ label, icon, active = false, badge, className, onClick, ...props }, ref) => {
  const hasBadge = badge !== undefined && badge > 0;

  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      aria-selected={active}
      aria-label={`${label}${hasBadge ? ` (${badge}件の通知)` : ""}`}
      onClick={onClick}
      className={cn(
        // ベース: 縦並び・中央揃え
        "relative flex flex-col items-center justify-center gap-1",
        "flex-1 py-2 min-w-0",
        // タップ領域
        "transition-colors duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info focus-visible:ring-offset-2 focus-visible:rounded-md",
        // アクティブ / 非アクティブ
        active
          ? "text-primary"
          : "text-text-muted hover:text-text-sub active:text-text-sub",
        className
      )}
      {...props}
    >
      {/* アイコンコンテナ + バッジ */}
      <span className="relative">
        {/* アクティブ時の背景ハイライト */}
        <span
          className={cn(
            "absolute inset-0 -m-1.5 rounded-full transition-colors duration-150",
            active ? "bg-primary/10" : "bg-transparent"
          )}
          aria-hidden="true"
        />
        {/* アイコン本体 */}
        <span className="relative block" aria-hidden="true">
          {icon}
        </span>
        {/* バッジ */}
        {hasBadge && (
          <span
            className={cn(
              "absolute -top-1.5 -right-2",
              "h-4 min-w-[16px] px-1",
              "rounded-full bg-danger text-white",
              "text-[10px] font-bold leading-4",
              "flex items-center justify-center"
            )}
            aria-hidden="true"
          >
            {badge > 99 ? "99+" : badge}
          </span>
        )}
      </span>

      {/* ラベル */}
      <span
        className={cn(
          "text-[10px] leading-none font-medium truncate max-w-full px-1",
          active ? "text-primary" : "text-text-muted"
        )}
      >
        {label}
      </span>
    </button>
  );
});
BottomTabItem.displayName = "BottomTabItem";
