import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/atoms/Button/Button";
import type { Spot } from "@/types/molecules";

/* ------------------------------------------------------------------
   Props
   ------------------------------------------------------------------ */
export interface CheckInDialogProps {
  /** ダイアログの開閉状態（親が管理） */
  open: boolean;
  /** 開閉変更コールバック（閉じる際に呼ばれる） */
  onOpenChange: (open: boolean) => void;
  /** チェックイン対象のスポット（undefined = スポット未検出） */
  spot?: Spot;
  /** 「チェックインする」ボタンのコールバック */
  onConfirm: () => void;
  /** 「キャンセル」ボタンのコールバック */
  onCancel: () => void;
  /** チェックイン処理中フラグ（確認ボタンを loading 状態にする） */
  loading?: boolean;
}

/* ------------------------------------------------------------------
   サブコンポーネント: スポット情報
   ------------------------------------------------------------------ */
function SpotInfo({ spot }: { spot: Spot }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-md bg-bg-base">
      {/* サムネイル */}
      <div className="shrink-0 h-12 w-12 rounded-sm overflow-hidden bg-border flex items-center justify-center">
        {spot.imageUrl ? (
          <img
            src={spot.imageUrl}
            alt={spot.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <MapPin size={20} className="text-primary" aria-hidden="true" />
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
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   メインコンポーネント
   ------------------------------------------------------------------ */
export const CheckInDialog = React.forwardRef<
  HTMLDivElement,
  CheckInDialogProps
>(({ open, onOpenChange, spot, onConfirm, onCancel, loading = false }, ref) => {
  const hasSpot = !!spot;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        {/* オーバーレイ */}
        <Dialog.Overlay
          className={cn(
            "fixed inset-0 z-40",
            "bg-overlay",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
          )}
        />

        {/* パネル */}
        <Dialog.Content
          ref={ref}
          className={cn(
            // 位置: モバイル想定で画面中央
            "fixed left-1/2 top-1/2 z-50",
            "-translate-x-1/2 -translate-y-1/2",
            // サイズ
            "w-[calc(100%-2rem)] max-w-sm",
            // スタイル
            "rounded-xl bg-bg-surface shadow-md p-6",
            // アニメーション
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
            "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
            "duration-200"
          )}
          // ESC で閉じる際に onCancel も呼ぶ
          onEscapeKeyDown={() => onCancel()}
          // オーバーレイクリックでキャンセル
          onInteractOutside={() => onCancel()}
        >
          {/* スクリーンリーダー用タイトル（視覚的には非表示） */}
          <VisuallyHidden asChild>
            <Dialog.Title>
              {hasSpot ? "チェックインの確認" : "スポットが見つかりません"}
            </Dialog.Title>
          </VisuallyHidden>

          {hasSpot ? (
            /* ---- スポットあり ---- */
            <>
              {/* アイコン + 見出し */}
              <div className="flex flex-col items-center gap-2 mb-5">
                <div className="h-12 w-12 rounded-full bg-primary-light flex items-center justify-center">
                  <MapPin size={24} className="text-primary" aria-hidden="true" />
                </div>
                <p className="text-h2 font-bold text-text-main text-center">
                  ここでチェックイン？
                </p>
                <p className="text-caption text-text-sub text-center">
                  場所を確認してください。
                  <br />
                  チェックインしてスタンプをゲット！
                </p>
              </div>

              {/* スポット情報 */}
              <SpotInfo spot={spot} />

              {/* ボタン群 */}
              <div className="flex gap-3 mt-5">
                <Button
                  variant="secondary"
                  size="md"
                  fullWidth
                  onClick={onCancel}
                  disabled={loading}
                  aria-label="チェックインをキャンセル"
                >
                  キャンセル
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  fullWidth
                  icon={<MapPin size={16} />}
                  loading={loading}
                  onClick={onConfirm}
                  aria-label={`${spot.name}にチェックインする`}
                >
                  チェックイン！
                </Button>
              </div>
            </>
          ) : (
            /* ---- スポットなし ---- */
            <>
              <div className="flex flex-col items-center gap-3 py-2">
                <div className="h-14 w-14 rounded-full bg-border flex items-center justify-center">
                  <MapPin size={26} className="text-text-muted" aria-hidden="true" />
                </div>
                <p className="text-h2 font-bold text-text-main text-center">
                  スポットが見つかりません
                </p>
                <p className="text-caption text-text-sub text-center">
                  近くにチェックインできるスポットがありません。
                  <br />
                  もう少し移動して再度お試しください。
                </p>
                <Button
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={onCancel}
                  className="mt-2"
                >
                  閉じる
                </Button>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
});
CheckInDialog.displayName = "CheckInDialog";
