import type { Meta, StoryObj } from "@storybook/react";
import { NearbySpotList } from "./NearbySpotList";
import type { Spot } from "@/types/molecules";

const spots: Spot[] = [
  {
    id: "1",
    name: "清水寺",
    area: "東山区",
    distance: "300m先",
    visited: false,
    imageUrl: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=96&h=96&fit=crop",
  },
  {
    id: "2",
    name: "伏見稲荷大社",
    area: "伏見区",
    distance: "1.2km先",
    visited: false,
    imageUrl: "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=96&h=96&fit=crop",
  },
  {
    id: "3",
    name: "金閣寺",
    area: "北区",
    distance: "2.4km先",
    visited: true,
    imageUrl: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=96&h=96&fit=crop",
  },
  {
    id: "4",
    name: "嵐山竹林",
    area: "右京区",
    distance: "3.1km先",
    visited: false,
  },
];

const meta: Meta<typeof NearbySpotList> = {
  title: "Organisms/NearbySpotList",
  component: NearbySpotList,
  tags: ["autodocs"],
  argTypes: {
    title:      { control: "text" },
    maxDisplay: { control: "number" },
    loading:    { control: "boolean" },
  },
  args: {
    spots,
    title:      "近くのスポット",
    maxDisplay: 3,
    loading:    false,
  },
  decorators: [(Story) => <div className="w-80 p-4"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof NearbySpotList>;

export const Default: Story = {
  args: { onSpotClick: (s) => alert(s.name), onViewAll: () => alert("すべて見る") },
};

export const Loading: Story = {
  args: { loading: true },
};

export const Empty: Story = {
  args: { spots: [] },
};

export const WithViewAll: Story = {
  args: {
    onViewAll: () => alert("すべて見る"),
    onSpotClick: (s) => alert(s.name),
  },
};

export const NonInteractive: Story = {};

export const ShowAll: Story = {
  args: { maxDisplay: 10 },
};

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-8 p-4 w-80">
      <div>
        <p className="text-caption text-text-sub mb-2">ローディング中</p>
        <NearbySpotList spots={[]} loading />
      </div>
      <div>
        <p className="text-caption text-text-sub mb-2">スポットなし</p>
        <NearbySpotList spots={[]} />
      </div>
      <div>
        <p className="text-caption text-text-sub mb-2">スポットあり（3件表示）</p>
        <NearbySpotList spots={spots} maxDisplay={3} onSpotClick={(s) => alert(s.name)} onViewAll={() => alert("すべて")} />
      </div>
    </div>
  ),
};
