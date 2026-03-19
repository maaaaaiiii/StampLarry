import type { Meta, StoryObj } from "@storybook/react";
import { StampCircle } from "./StampCircle";

const meta: Meta<typeof StampCircle> = {
  title: "Atoms/StampCircle",
  component: StampCircle,
  tags: ["autodocs"],
  argTypes: {
    state: {
      control: "select",
      options: ["acquired", "empty", "next"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    number: { control: "number" },
  },
  args: {
    state:  "empty",
    size:   "md",
    number: 1,
  },
};

export default meta;
type Story = StoryObj<typeof StampCircle>;

export const Empty: Story = { args: { state: "empty", number: 5 } };

export const Acquired: Story = { args: { state: "acquired", number: 1 } };

export const Next: Story = { args: { state: "next", number: 3 } };

export const SmallSize: Story = { args: { state: "acquired", size: "sm" } };

export const LargeSize: Story = { args: { state: "acquired", size: "lg" } };

/* ---- スタンプグリッド（画面と同じ並び） ---- */
export const StampGrid: Story = {
  render: () => {
    const stamps = Array.from({ length: 12 }, (_, i) => i + 1);
    const acquired = 3;
    return (
      <div className="p-4 bg-bg-surface rounded-md inline-block">
        <p className="text-caption text-text-sub mb-3">京都スタンプラリー {acquired}/12</p>
        <div className="grid grid-cols-4 gap-3">
          {stamps.map((n) => (
            <StampCircle
              key={n}
              number={n}
              state={n <= acquired ? "acquired" : n === acquired + 1 ? "next" : "empty"}
              size="md"
            />
          ))}
        </div>
      </div>
    );
  },
};

export const AllStates: Story = {
  render: () => (
    <div className="flex items-center gap-4 p-4">
      <div className="flex flex-col items-center gap-2">
        <StampCircle state="acquired" number={1} />
        <span className="text-caption text-text-muted">取得済み</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <StampCircle state="next" number={2} />
        <span className="text-caption text-text-muted">次のスタンプ</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <StampCircle state="empty" number={3} />
        <span className="text-caption text-text-muted">未取得</span>
      </div>
    </div>
  ),
};
