import React, { useState, useEffect } from "react";
import { NavigationBar }  from "@/components/organisms/NavigationBar/NavigationBar";
import { StampGrid }      from "@/components/organisms/StampGrid/StampGrid";
import { NearbySpotList } from "@/components/organisms/NearbySpotList/NearbySpotList";
import { fetchNearbySpots, DUMMY_RALLY, DUMMY_REWARDS } from "@/data/mock";
import type { Spot } from "@/types/molecules";

export interface StampBookPageProps {
  stampCurrent: number;
  onNavigate?: (tab: string) => void;
  onSpotClick?: (spot: Spot) => void;
}

export function StampBookPage({ stampCurrent, onNavigate, onSpotClick }: StampBookPageProps) {
  const [spots,        setSpots]        = useState<Spot[]>([]);
  const [spotsLoading, setSpotsLoading] = useState(true);

  const rally      = DUMMY_RALLY;
  const stampTotal = rally.totalStamps;

  const nextReward = DUMMY_REWARDS
    .filter((r) => r.requiredStamps > stampCurrent)
    .sort((a, b) => a.requiredStamps - b.requiredStamps)[0];

  useEffect(() => {
    let cancelled = false;
    fetchNearbySpots().then((list) => {
      if (!cancelled) {
        setSpots(list.filter((s) => !s.visited));
        setSpotsLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="flex flex-col min-h-full">
      <NavigationBar title="スタンプ帳" />

      <div className="flex flex-col gap-4 p-4 pb-6">
        <StampGrid
          rallyName={rally.name}
          current={stampCurrent}
          total={stampTotal}
          columns={4}
          stampSize="md"
          nextMilestone={nextReward?.requiredStamps}
          nextRewardLabel={nextReward?.title}
        />

        <NearbySpotList
          spots={spots}
          maxDisplay={3}
          loading={spotsLoading}
          onSpotClick={(spot) => {
            onSpotClick?.(spot);
            onNavigate?.("checkin");
          }}
          onViewAll={() => onNavigate?.("checkin")}
        />
      </div>
    </div>
  );
}
