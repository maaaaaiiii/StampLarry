import type { Meta, StoryObj } from "@storybook/react";
import { CheckInCard } from "./CheckInCard";
import type { Spot } from "@/types/molecules";

const spotSakura: Spot = {
  id: "s1",
  name: "カフェ さくら",
  area: "品川",
  distance: "150m先",
  visited: false,
  imageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=96&h=96&fit=crop",
};

const meta: Meta<typeof CheckInCard> = {
  title: "Organisms/CheckInCard",
  component: CheckInCard,
  tags: ["autodocs"],
  argTypes: {
    stampCurrent: { control: { type: "range", min: 0, max: 5 } },
    stampTotal:   { control: "number" },
    loading:      { control: "boolean" },
  },
  args: {
    nearbySpot:   spotSakura,
    stampCurrent: 2,
    stampTotal:   5,
    loading:      false,
  },
  decorators: [(Story) => (
    <div className="w-80 p-4">
      <Story />
    </div>
  )],
};
export default meta;
type Story = StoryObj<typeof CheckInCard>;

export const WithSpot: Story = {};

export const NoSpot: Story = {
  args: { nearbySpot: undefined },
};

export const Loading: Story = {
  args: { loading: true },
};

export const ZeroStamps: Story = {
  args: { stampCurrent: 0 },
};

export const AllComplete: Story = {
  args: { stampCurrent: 5, stampTotal: 5 },
};

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-4 w-80">
      <div>
        <p className="text-caption text-text-sub mb-2">スポット検出あり（2/5）</p>
        <CheckInCard nearbySpot={spotSakura} stampCurrent={2} stampTotal={5}
          onCheckIn={() => alert("チェックイン！")} />
      </div>
      <div>
        <p className="text-caption text-text-sub mb-2">スポット未検出</p>
        <CheckInCard nearbySpot={undefined} stampCurrent={2} stampTotal={5} />
      </div>
      <div>
        <p className="text-caption text-text-sub mb-2">全スタンプ達成</p>
        <CheckInCard nearbySpot={spotSakura} stampCurrent={5} stampTotal={5} />
      </div>
    </div>
  ),
};
