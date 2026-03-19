import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * MobileShell
 * -----------
 * スマホ画面（390px想定）を模したシェル。
 * - top: NavigationBar スロット
 * - middle: スクロール可能なコンテンツ領域
 * - bottom: BottomTabBar スロット
 */
export interface MobileShellProps {
  nav?: React.ReactNode;
  children: React.ReactNode;
  tabBar?: React.ReactNode;
  /** Storybook 等でスマホ枠を表示する */
  showFrame?: boolean;
}

export function MobileShell({
  nav,
  children,
  tabBar,
  showFrame = false,
}: MobileShellProps) {
  return (
    <div
      className={cn(
        "flex flex-col",
        showFrame
          ? "w-[390px] h-[844px] mx-auto rounded-[44px] overflow-hidden border-4 border-gray-800 shadow-2xl"
          : "w-full h-svh"
      )}
    >
      {/* NavigationBar */}
      {nav && <div className="shrink-0">{nav}</div>}

      {/* スクロール可能コンテンツ */}
      <main
        className="flex-1 overflow-y-auto bg-bg-base"
        tabIndex={-1}
        id="main-content"
      >
        {children}
      </main>

      {/* BottomTabBar */}
      {tabBar && <div className="shrink-0">{tabBar}</div>}
    </div>
  );
}
