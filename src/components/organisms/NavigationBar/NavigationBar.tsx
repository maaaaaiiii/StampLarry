import * as React from "react";
import { ChevronLeft, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Props
   ------------------------------------------------------------------ */
export interface NavigationBarProps extends React.HTMLAttributes<HTMLElement> {
  /** 画面タイトル */
  title: string;
  /** タイトルをプライマリカラーで表示する（ホーム画面用） */
  primaryTitle?: boolean;
  /** 戻るボタンを表示するか */
  showBack?: boolean;
  /** 戻るボタン押下コールバック */
  onBack?: () => void;
  /** 通知ベルを表示するか */
  showNotification?: boolean;
  /** 通知バッジ数（0 / undefined = バッジ非表示） */
  notificationCount?: number;
  /** 通知ベル押下コールバック */
  onNotification?: () => void;
  /**
   * 右端に任意のコンテンツを差し込む（通知ベルと排他）
   * showNotification=true のときは無視される
   */
  rightContent?: React.ReactNode;
}

/* ------------------------------------------------------------------
   Component
   ------------------------------------------------------------------ */
export const NavigationBar = React.forwardRef<
  HTMLElement,
  NavigationBarProps
>(
  (
    {
      title,
      primaryTitle = false,
      showBack = false,
      onBack,
      showNotification = false,
      notificationCount,
      onNotification,
      rightContent,
      className,
      ...props
    },
    ref
  ) => {
    const hasBadge =
      notificationCount !== undefined && notificationCount > 0;

    return (
      <header
        ref={ref}
        className={cn(
          "flex items-center justify-between",
          "h-14 px-4",
          "bg-bg-surface border-b border-border",
          className
        )}
        {...props}
      >
        {/* 左: 戻るボタン（またはスペーサー） */}
        <div className="w-10 flex items-center">
          {showBack && (
            <button
              type="button"
              aria-label="前の画面に戻る"
              onClick={onBack}
              className={cn(
                "h-9 w-9 rounded-full flex items-center justify-center",
                "text-text-sub",
                "hover:bg-bg-base active:bg-border",
                "transition-colors duration-150",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-info focus-visible:ring-offset-2"
              )}
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
          )}
        </div>

        {/* 中央: タイトル */}
        <h1
          className={cn(
            "flex-1 text-center font-bold truncate px-2",
            primaryTitle
              ? "text-h2 text-primary"
              : "text-body-strong text-text-main"
          )}
        >
          {title}
        </h1>

        {/* 右: 通知ベル / rightContent / スペーサー */}
        <div className="w-10 flex items-center justify-end">
          {showNotification ? (
            <button
              type="button"
              aria-label={
                hasBadge
                  ? `通知 ${notificationCount}件`
                  : "通知"
              }
              onClick={onNotification}
              className={cn(
                "relative h-9 w-9 rounded-full flex items-center justify-center",
                "text-text-sub",
                "hover:bg-bg-base active:bg-border",
                "transition-colors duration-150",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-info focus-visible:ring-offset-2"
              )}
            >
              <Bell size={20} aria-hidden="true" />
              {hasBadge && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-1 right-1",
                    "h-4 min-w-[16px] px-1",
                    "rounded-full bg-danger text-white",
                    "text-[10px] font-bold leading-4",
                    "flex items-center justify-center"
                  )}
                >
                  {(notificationCount ?? 0) > 99
                    ? "99+"
                    : notificationCount}
                </span>
              )}
            </button>
          ) : (
            rightContent ?? null
          )}
        </div>
      </header>
    );
  }
);
NavigationBar.displayName = "NavigationBar";
