import * as React from "react";
import { MapPin, BookOpen, Gift } from "lucide-react";
import { cn } from "@/lib/utils";
import { BottomTabItem } from "@/components/molecules/BottomTabItem/BottomTabItem";

/* ------------------------------------------------------------------
   型
   ------------------------------------------------------------------ */
export type TabId = "checkin" | "stamp" | "reward";

export interface BottomTabBarProps extends React.HTMLAttributes<HTMLElement> {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  /** 各タブの未読バッジ数 */
  badges?: Partial<Record<TabId, number>>;
}

/* ------------------------------------------------------------------
   タブ定義
   ------------------------------------------------------------------ */
const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "checkin", label: "チェックイン", icon: <MapPin   size={22} /> },
  { id: "stamp",   label: "スタンプ",     icon: <BookOpen size={22} /> },
  { id: "reward",  label: "ご褒美",       icon: <Gift     size={22} /> },
];

/* ------------------------------------------------------------------
   Component
   ------------------------------------------------------------------ */
export const BottomTabBar = React.forwardRef<HTMLElement, BottomTabBarProps>(
  ({ activeTab, onTabChange, badges = {}, className, ...props }, ref) => (
    <nav
      ref={ref}
      role="tablist"
      aria-label="メインナビゲーション"
      className={cn(
        "flex items-stretch",
        "border-t border-border bg-bg-surface",
        "pt-1 pb-2",   // タブアイテムの上下余白
        className
      )}
      {...props}
    >
      {TABS.map((tab) => (
        <BottomTabItem
          key={tab.id}
          label={tab.label}
          icon={tab.icon}
          active={activeTab === tab.id}
          badge={badges[tab.id]}
          onClick={() => onTabChange(tab.id)}
        />
      ))}
    </nav>
  )
);
BottomTabBar.displayName = "BottomTabBar";
