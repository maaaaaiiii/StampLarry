import type { Meta, StoryObj } from "@storybook/react";
import { SpotCard } from "./SpotCard";
import type { Spot } from "@/types/molecules";

/* ---- ダミーデータ ---- */
const spotUnvisited: Spot = {
  id: "1",
  name: "清水寺",
  area: "東山区",
  distance: "300m先",
  visited: false,
};

const spotVisited: Spot = {
  id: "2",
  name: "カフェ さくら",
  area: "品川",
  distance: "150m先",
  visited: true,
  imageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=96&h=96&fit=crop",
};

const spotFar: Spot = {
  id: "3",
  name: "伏見稲荷大社",
  area: "伏見区",
  distance: "1.2km先",
  visited: false,
};

const meta: Meta<typeof SpotCard> = {
  title: "Molecules/SpotCard",
  component: SpotCard,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["compact", "standard", "featured"],
    },
    interactive: { control: "boolean" },
  },
  args: {
    spot: spotUnvisited,
    variant: "standard",
    interactive: true,
  },
  decorators: [(Story) => <div className="w-80 p-4"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof SpotCard>;

/* ---- 個別ストーリー ---- */
export const Unvisited: Story = {};

export const Visited: Story = {
  args: { spot: spotVisited },
};

export const Compact: Story = {
  args: { spot: spotUnvisited, variant: "compact" },
};

export const Featured: Story = {
  args: { spot: spotVisited, variant: "featured" },
};

export const NonInteractive: Story = {
  args: { interactive: false },
};

export const WithoutImage: Story = {
  args: { spot: { ...spotUnvisited, imageUrl: undefined } },
};

/* ---- リスト表示 ---- */
export const SpotList: Story = {
  render: () => (
    <div className="flex flex-col gap-3 p-4 w-80 bg-bg-base rounded-lg">
      <p className="text-body-strong text-text-main">近くのスポット</p>
      {[spotVisited, spotUnvisited, spotFar].map((spot) => (
        <SpotCard
          key={spot.id}
          spot={spot}
          variant="standard"
          onClick={() => alert(`${spot.name} をタップ`)}
        />
      ))}
    </div>
  ),
};

/* ---- すべてのvariantを並べる ---- */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-4 w-80">
      <div>
        <p className="text-caption text-text-sub mb-2">compact</p>
        <SpotCard spot={spotUnvisited} variant="compact" />
      </div>
      <div>
        <p className="text-caption text-text-sub mb-2">standard（未訪問）</p>
        <SpotCard spot={spotUnvisited} variant="standard" />
      </div>
      <div>
        <p className="text-caption text-text-sub mb-2">standard（訪問済み）</p>
        <SpotCard spot={spotVisited} variant="standard" />
      </div>
      <div>
        <p className="text-caption text-text-sub mb-2">featured</p>
        <SpotCard spot={spotVisited} variant="featured" />
      </div>
    </div>
  ),
};
