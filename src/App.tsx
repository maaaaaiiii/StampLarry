import React, { useState, useCallback } from "react";
import { MobileShell }   from "@/components/layout/MobileShell";
import { BottomTabBar }  from "@/components/organisms/BottomTabBar/BottomTabBar";
import { CheckInPage }   from "@/pages/CheckInPage/CheckInPage";
import { StampBookPage } from "@/pages/StampBookPage/StampBookPage";
import { RewardPage }    from "@/pages/RewardPage/RewardPage";
import type { TabId }    from "@/components/organisms/BottomTabBar/BottomTabBar";
import "./index.css";

/**
 * App — グローバル状態の唯一の管理者
 * - stampCurrent: 全ページで共有
 * - activeTab: タブ切替
 * - onStampEarned: CheckInPage からスタンプ+1 の通知を受け取る
 */
export default function App() {
  const [activeTab,     setActiveTab]     = useState<TabId>("checkin");
  const [stampCurrent,  setStampCurrent]  = useState<number>(2);

  const handleStampEarned = useCallback(() => {
    setStampCurrent((n) => n + 1);
  }, []);

  const page = {
    checkin: (
      <CheckInPage
        stampCurrent={stampCurrent}
        onStampEarned={handleStampEarned}
        onNavigate={(tab) => setActiveTab(tab as TabId)}
      />
    ),
    stamp: (
      <StampBookPage
        stampCurrent={stampCurrent}
        onNavigate={(tab) => setActiveTab(tab as TabId)}
      />
    ),
    reward: (
      <RewardPage stampCurrent={stampCurrent} />
    ),
  }[activeTab];

  return (
    <MobileShell
      tabBar={
        <BottomTabBar
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      }
    >
      {page}
    </MobileShell>
  );
}
