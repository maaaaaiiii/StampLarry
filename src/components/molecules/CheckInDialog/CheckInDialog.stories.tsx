import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { CheckInDialog } from "./CheckInDialog";
import { Button } from "@/components/atoms/Button/Button";
import { MapPin } from "lucide-react";
import type { Spot } from "@/types/molecules";

const spotSakura: Spot = {
  id: "s1",
  name: "カフェ さくら",
  area: "品川",
  distance: "150m先",
  visited: false,
  imageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=96&h=96&fit=crop",
};

/* ---- インタラクティブラッパー ---- */
function DialogDemo({
  spot,
  loading = false,
}: {
  spot?: Spot;
  loading?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = () => {
    if (loading) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setOpen(false);
      }, 2000);
    } else {
      setOpen(false);
    }
  };

  return (
    <div className="p-6 flex flex-col items-center gap-4">
      <Button
        variant="primary"
        icon={<MapPin size={16} />}
        onClick={() => setOpen(true)}
      >
        チェックイン
      </Button>

      <CheckInDialog
        open={open}
        onOpenChange={setOpen}
        spot={spot}
        onConfirm={handleConfirm}
        onCancel={() => setOpen(false)}
        loading={isLoading}
      />
    </div>
  );
}

const meta: Meta<typeof CheckInDialog> = {
  title: "Molecules/CheckInDialog",
  component: CheckInDialog,
  tags: ["autodocs"],
  parameters: {
    // Storybook の viewport をモバイルに
    viewport: { defaultViewport: "mobile1" },
  },
};
export default meta;
type Story = StoryObj<typeof CheckInDialog>;

/* ---- インタラクティブストーリー ---- */
export const Default: Story = {
  render: () => <DialogDemo spot={spotSakura} />,
};

export const LoadingOnConfirm: Story = {
  name: "Loading（チェックイン処理中）",
  render: () => <DialogDemo spot={spotSakura} loading />,
};

export const NoSpotFound: Story = {
  name: "スポット未検出",
  render: () => <DialogDemo spot={undefined} />,
};

/* ---- 常に開いた状態（レイアウト確認用） ---- */
export const AlwaysOpen: Story = {
  name: "Open（静的確認）",
  render: () => (
    <div className="relative h-[600px] w-full bg-overlay/30 rounded-lg overflow-hidden flex items-center justify-center">
      <div className="w-[calc(100%-2rem)] max-w-sm rounded-xl bg-bg-surface shadow-md p-6">
        <div className="flex flex-col items-center gap-2 mb-5">
          <div className="h-12 w-12 rounded-full bg-primary-light flex items-center justify-center">
            <MapPin size={24} className="text-primary" />
          </div>
          <p className="text-h2 font-bold text-text-main text-center">
            ここでチェックイン？
          </p>
          <p className="text-caption text-text-sub text-center">
            場所を確認してください。<br />
            チェックインしてスタンプをゲット！
          </p>
        </div>
        {/* SpotInfo のプレビュー */}
        <div className="flex items-center gap-3 p-3 rounded-md bg-bg-base">
          <div className="shrink-0 h-12 w-12 rounded-sm overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=96&h=96&fit=crop"
              alt={spotSakura.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="text-body-strong text-text-main">{spotSakura.name}</p>
            <p className="text-caption text-text-sub">{spotSakura.area} · {spotSakura.distance}</p>
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <Button variant="secondary" size="md" fullWidth>キャンセル</Button>
          <Button variant="primary" size="md" fullWidth icon={<MapPin size={16} />}>
            チェックイン！
          </Button>
        </div>
      </div>
    </div>
  ),
};

export const AlwaysOpenNoSpot: Story = {
  name: "Open スポット未検出（静的確認）",
  render: () => (
    <div className="relative h-[400px] w-full bg-overlay/30 rounded-lg overflow-hidden flex items-center justify-center">
      <div className="w-[calc(100%-2rem)] max-w-sm rounded-xl bg-bg-surface shadow-md p-6">
        <div className="flex flex-col items-center gap-3 py-2">
          <div className="h-14 w-14 rounded-full bg-border flex items-center justify-center">
            <MapPin size={26} className="text-text-muted" />
          </div>
          <p className="text-h2 font-bold text-text-main text-center">スポットが見つかりません</p>
          <p className="text-caption text-text-sub text-center">
            近くにチェックインできるスポットがありません。<br />
            もう少し移動して再度お試しください。
          </p>
          <Button variant="primary" size="md" fullWidth className="mt-2">閉じる</Button>
        </div>
      </div>
    </div>
  ),
};
