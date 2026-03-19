import React, { useState, useEffect, useCallback, useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import { NavigationBar }  from "@/components/organisms/NavigationBar/NavigationBar";
import { CheckInCard }    from "@/components/organisms/CheckInCard/CheckInCard";
import { NearbySpotList } from "@/components/organisms/NearbySpotList/NearbySpotList";
import { CheckInDialog }  from "@/components/molecules/CheckInDialog/CheckInDialog";
import { Toast }          from "@/components/atoms/Toast/Toast";
import {
  fetchNearbySpots,
  fetchNearestSpot,
  postCheckIn,
  DUMMY_RALLY,
} from "@/data/mock";
import type { Spot } from "@/types/molecules";

/* ------------------------------------------------------------------
   Props
   ------------------------------------------------------------------ */
export interface CheckInPageProps {
  /** App.tsx から受け取る共有スタンプ数 */
  stampCurrent: number;
  /** チェックイン成功時に App.tsx へ通知 */
  onStampEarned?: () => void;
  onNavigate?: (tab: string) => void;
}

/* ------------------------------------------------------------------
   CheckInPage
   ------------------------------------------------------------------ */
export function CheckInPage({
  stampCurrent,
  onStampEarned,
  onNavigate,
}: CheckInPageProps) {
  const [nearbySpot,   setNearbySpot]   = useState<Spot | undefined>();
  const [spots,        setSpots]        = useState<Spot[]>([]);
  const [spotsLoading, setSpotsLoading] = useState(true);
  const [detecting,    setDetecting]    = useState(true);   // GPS検出フェーズ
  const [dialogOpen,   setDialogOpen]   = useState(false);
  const [checkingIn,   setCheckingIn]   = useState(false);
  const [toast,        setToast]        = useState<{
    message: string; variant: "success" | "error";
  } | null>(null);

  const stampTotal       = DUMMY_RALLY.totalStamps;
  const isComplete       = stampCurrent >= stampTotal;
  const successAnnounced = useRef(false);

  /* ── 初期データ取得（GPS検出シミュレーション） ── */
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [near, list] = await Promise.all([
        fetchNearestSpot(),
        fetchNearbySpots(),
      ]);
      if (cancelled) return;
      setNearbySpot(near ?? undefined);
      setSpots(list);
      setDetecting(false);
      setSpotsLoading(false);
    })();
    return () => { cancelled = true; };
  }, []);

  /* ── チェックインボタン → ダイアログ表示 ── */
  const handleCheckInPress = useCallback(() => {
    if (!nearbySpot) return;
    setDialogOpen(true);
  }, [nearbySpot]);

  /* ── ダイアログ確認 → API送信 → スタンプ反映 ── */
  const handleConfirm = useCallback(async () => {
    if (!nearbySpot) return;
    setCheckingIn(true);
    try {
      const { success } = await postCheckIn(nearbySpot.id);
      if (success) {
        onStampEarned?.();                         // App.tsx へ通知
        setSpots((prev) =>
          prev.map((s) => s.id === nearbySpot.id ? { ...s, visited: true } : s)
        );
        setNearbySpot(undefined);
        setDialogOpen(false);
        setToast({ message: "スタンプをゲット！🎉", variant: "success" });
        successAnnounced.current = true;
      }
    } catch {
      setToast({ message: "チェックインに失敗しました", variant: "error" });
    } finally {
      setCheckingIn(false);
    }
  }, [nearbySpot, onStampEarned]);

  const handleCancel = useCallback(() => setDialogOpen(false), []);
  const hideToast    = useCallback(() => setToast(null),       []);

  /* ── UI ── */
  return (
    <div className="flex flex-col min-h-full">
      {/* ── skip link ── */}
      <a
        href="#main-checkin"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50
                   focus:px-3 focus:py-1 focus:bg-primary focus:text-white focus:rounded-md text-caption"
      >
        メインコンテンツへスキップ
      </a>

      {/* ── NavigationBar ── */}
      <NavigationBar
        title="スタンプラリー"
        primaryTitle
        showNotification
        notificationCount={0}
        onNotification={() => {}}
      />

      {/* ── 全達成バナー ── */}
      {isComplete && (
        <div
          className="mx-4 mt-3 flex items-center gap-2 px-4 py-2.5
                     bg-success/10 text-success rounded-lg text-caption font-medium"
          role="status"
          aria-live="polite"
        >
          <CheckCircle2 size={16} aria-hidden="true" />
          全スタンプ達成！ご褒美を受け取ってください
        </div>
      )}

      {/* ── コンテンツ ── */}
      <div id="main-checkin" className="flex flex-col gap-4 p-4">
        <CheckInCard
          nearbySpot={nearbySpot}
          stampCurrent={stampCurrent}
          stampTotal={stampTotal}
          onCheckIn={handleCheckInPress}
          loading={checkingIn}
          detecting={detecting}
          previewStamps={5}
        />

        <NearbySpotList
          spots={spots}
          maxDisplay={3}
          loading={spotsLoading}
          onSpotClick={(spot) => { setNearbySpot(spot); setDialogOpen(true); }}
          onViewAll={() => onNavigate?.("stamp")}
        />
      </div>

      {/* ── チェックインダイアログ ── */}
      <CheckInDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        spot={nearbySpot}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        loading={checkingIn}
      />

      {/* ── トースト ── */}
      {toast && (
        <div
          className="fixed bottom-20 inset-x-4 z-50 flex justify-center"
          aria-live="assertive"
          aria-atomic="true"
        >
          <div className="w-full max-w-sm">
            <Toast message={toast.message} variant={toast.variant} onClose={hideToast} />
          </div>
        </div>
      )}
    </div>
  );
}
