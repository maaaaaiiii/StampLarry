/**
 * mock.ts
 * -------
 * 将来的な API 接続を想定したモック関数群。
 * 実装時はここを fetch/axios に差し替えるだけで済む構成にする。
 */

import type { Spot, Reward } from "@/types/molecules";

/* ============================================================
   Dummy データ
   ============================================================ */

export const DUMMY_SPOTS: Spot[] = [
  {
    id: "spot-1",
    name: "カフェ さくら",
    area: "品川",
    distance: "150m先",
    visited: false,
    imageUrl:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=96&h=96&fit=crop",
  },
  {
    id: "spot-2",
    name: "清水寺",
    area: "東山区",
    distance: "300m先",
    visited: false,
    imageUrl:
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=96&h=96&fit=crop",
  },
  {
    id: "spot-3",
    name: "伏見稲荷大社",
    area: "伏見区",
    distance: "1.2km先",
    visited: false,
    imageUrl:
      "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=96&h=96&fit=crop",
  },
  {
    id: "spot-4",
    name: "金閣寺",
    area: "北区",
    distance: "2.4km先",
    visited: true,
    imageUrl:
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=96&h=96&fit=crop",
  },
];

export const DUMMY_REWARDS: Reward[] = [
  {
    id: "reward-1",
    title: "抹茶ラテ無料券",
    description: "提携カフェで抹茶ラテ1杯無料",
    requiredStamps: 5,
    remaining: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=112&h=112&fit=crop",
  },
  {
    id: "reward-2",
    title: "和菓子詰め合わせ",
    description: "京都老舗の和菓子セット",
    requiredStamps: 8,
    remaining: 3,
    imageUrl:
      "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=112&h=112&fit=crop",
  },
  {
    id: "reward-3",
    title: "限定ツアーご招待",
    description: "ガイド付き京都特別ツアー",
    requiredStamps: 12,
    imageUrl:
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=112&h=112&fit=crop",
  },
];

export const DUMMY_RALLY = {
  id: "rally-1",
  name: "京都スタンプラリー",
  totalStamps: 12,
};

/* ============================================================
   モック API 関数
   将来: fetch(`/api/spots/nearby`) 等に差し替え
   ============================================================ */

/** 近くのスポット一覧を取得（モック: 500ms 遅延） */
export async function fetchNearbySpots(): Promise<Spot[]> {
  await delay(500);
  // 未訪問スポットを先頭に並べる
  return [...DUMMY_SPOTS].sort((a, b) => Number(a.visited) - Number(b.visited));
}

/** 最近接スポットを取得（チェックインボタン用） */
export async function fetchNearestSpot(): Promise<Spot | null> {
  await delay(300);
  const unvisited = DUMMY_SPOTS.filter((s) => !s.visited);
  return unvisited[0] ?? null;
}

/** 報酬一覧を取得 */
export async function fetchRewards(): Promise<Reward[]> {
  await delay(400);
  return DUMMY_REWARDS;
}

/** チェックイン実行（スポットID を送信） */
export async function postCheckIn(spotId: string): Promise<{ success: boolean }> {
  await delay(1200);
  console.log("[mock] checkIn:", spotId);
  return { success: true };
}

/** 報酬受取（報酬ID を送信） */
export async function postClaimReward(
  rewardId: string
): Promise<{ success: boolean }> {
  await delay(800);
  console.log("[mock] claimReward:", rewardId);
  return { success: true };
}

/* ============================================================
   ユーティリティ
   ============================================================ */
function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
