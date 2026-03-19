/* ============================================================
   Molecules — 共通データ型定義
   ============================================================ */

/** スポット情報 */
export interface Spot {
  id: string;
  name: string;
  area: string;
  /** 距離文字列 e.g. "150m先" */
  distance?: string;
  /** 訪問状態 */
  visited: boolean;
  /** サムネイル画像URL */
  imageUrl?: string;
}

/** 報酬情報 */
export interface Reward {
  id: string;
  title: string;
  description?: string;
  /** 獲得に必要なスタンプ数 */
  requiredStamps: number;
  /** 残り獲得可能数 */
  remaining?: number;
  imageUrl?: string;
}

/** スタンプラリー進捗 */
export interface StampProgress {
  /** 取得済みスタンプ数 */
  current: number;
  /** 合計スタンプ数 */
  total: number;
  /** 次の報酬に必要なスタンプ数 */
  nextMilestone?: number;
}
