import type { Meta, StoryObj } from "@storybook/react";
import { StampGrid } from "./StampGrid";

const meta: Meta<typeof StampGrid> = {
  title: "Organisms/StampGrid",
  component: StampGrid,
  tags: ["autodocs"],
  argTypes: {
    current:    { control: { type: "range", min: 0, max: 12 } },
    total:      { control: "number" },
    columns:    { control: "select", options: [3, 4] },
    stampSize:  { control: "select", options: ["sm", "md", "lg"] },
    rallyName:  { control: "text" },
    nextMilestone:  { control: "number" },
    nextRewardLabel: { control: "text" },
  },
  args: {
    rallyName: "京都スタンプラリー",
    current:   3,
    total:     12,
    columns:   4,
    stampSize: "md",
    nextMilestone:   5,
    nextRewardLabel: "抹茶ラテ無料券",
  },
  decorators: [(Story) => <div className="w-80 p-4"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof StampGrid>;

export const InProgress: Story = {};

export const Empty: Story = {
  args: { current: 0, nextMilestone: 5 },
};

export const HalfComplete: Story = {
  args: { current: 6, nextMilestone: 8, nextRewardLabel: "和菓子詰め合わせ" },
};

export const NearMilestone: Story = {
  args: { current: 4, nextMilestone: 5, nextRewardLabel: "抹茶ラテ無料券" },
};

export const MilestoneReached: Story = {
  args: { current: 5, nextMilestone: 5, nextRewardLabel: "抹茶ラテ無料券" },
};

export const AllComplete: Story = {
  args: { current: 12, nextMilestone: undefined },
};

export const ThreeColumns: Story = {
  args: { columns: 3, total: 9, current: 3 },
};

export const SmallStamps: Story = {
  args: { stampSize: "sm" },
};

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-4 w-80">
      <div>
        <p className="text-caption text-text-sub mb-2">未開始（0/12）</p>
        <StampGrid rallyName="京都スタンプラリー" current={0} total={12}
          nextMilestone={5} nextRewardLabel="抹茶ラテ無料券" />
      </div>
      <div>
        <p className="text-caption text-text-sub mb-2">途中（3/12）</p>
        <StampGrid rallyName="京都スタンプラリー" current={3} total={12}
          nextMilestone={5} nextRewardLabel="抹茶ラテ無料券" />
      </div>
      <div>
        <p className="text-caption text-text-sub mb-2">全達成（12/12）</p>
        <StampGrid rallyName="京都スタンプラリー" current={12} total={12} />
      </div>
    </div>
  ),
};
