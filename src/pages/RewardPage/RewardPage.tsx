import React, { useState, useEffect, useCallback } from "react";
import { NavigationBar } from "@/components/organisms/NavigationBar/NavigationBar";
import { RewardList }    from "@/components/organisms/RewardList/RewardList";
import { Toast }         from "@/components/atoms/Toast/Toast";
import { fetchRewards, postClaimReward, DUMMY_RALLY } from "@/data/mock";
import type { Reward } from "@/types/molecules";

export interface RewardPageProps {
  stampCurrent: number;
}

export function RewardPage({ stampCurrent }: RewardPageProps) {
  const [rewards,        setRewards]        = useState<Reward[]>([]);
  const [rewardsLoading, setRewardsLoading] = useState(true);
  const [claimedIds,     setClaimedIds]     = useState<string[]>([]);
  const [claiming,       setClaiming]       = useState<string | null>(null);
  const [toast,          setToast]          = useState<{
    message: string; variant: "success" | "error";
  } | null>(null);

  const stampTotal = DUMMY_RALLY.totalStamps;

  useEffect(() => {
    let cancelled = false;
    fetchRewards().then((list) => {
      if (!cancelled) { setRewards(list); setRewardsLoading(false); }
    });
    return () => { cancelled = true; };
  }, []);

  const handleRewardClick = useCallback(async (reward: Reward) => {
    if (claiming) return;
    setClaiming(reward.id);
    try {
      const { success } = await postClaimReward(reward.id);
      if (success) {
        setClaimedIds((prev) => [...prev, reward.id]);
        setToast({ message: `「${reward.title}」を受け取りました！`, variant: "success" });
      }
    } catch {
      setToast({ message: "受取に失敗しました", variant: "error" });
    } finally {
      setClaiming(null);
    }
  }, [claiming]);

  return (
    <div className="flex flex-col min-h-full relative">
      <NavigationBar title="ご褒美" />

      <div className="p-4 pb-6">
        <RewardList
          rewards={rewards}
          currentStamps={stampCurrent}
          totalStamps={stampTotal}
          claimedIds={claimedIds}
          onRewardClick={handleRewardClick}
          loading={rewardsLoading}
        />
      </div>

      {/* 受取中オーバーレイ */}
      {claiming && (
        <div
          className="fixed inset-0 z-40 bg-overlay flex items-center justify-center"
          role="status"
          aria-label="受取処理中"
          aria-live="assertive"
        >
          <div className="bg-bg-surface rounded-2xl px-8 py-6 flex flex-col items-center gap-3 shadow-md">
            <span
              className="h-9 w-9 rounded-full border-4 border-primary border-t-transparent animate-spin"
              aria-hidden="true"
            />
            <p className="text-body-strong text-text-main">受取処理中...</p>
          </div>
        </div>
      )}

      {/* トースト */}
      {toast && (
        <div
          className="fixed bottom-20 inset-x-4 z-50 flex justify-center"
          aria-live="assertive"
          aria-atomic="true"
        >
          <div className="w-full max-w-sm">
            <Toast message={toast.message} variant={toast.variant} onClose={() => setToast(null)} />
          </div>
        </div>
      )}
    </div>
  );
}
