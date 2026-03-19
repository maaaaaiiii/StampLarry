import type { Meta, StoryObj } from "@storybook/react";
import { StampRow } from "./StampRow";

const meta: Meta<typeof StampRow> = {
  title: "Molecules/StampRow",
  component: StampRow,
  tags: ["autodocs"],
  argTypes: {
    current:      { control: { type: "range", min: 0, max: 12 } },
    total:        { control: "number" },
    stampSize:    { control: "select", options: ["sm", "md", "lg"] },
    showProgress: { control: "boolean" },
    showCount:    { control: "boolean" },
  },
  args: {
    current:      2,
    total:        5,
    stampSize:    "md",
    showProgress: true,
    showCount:    true,
  },
  decorators: [(Story) => <div className="w-80 p-4 bg-bg-surface rounded-md"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof StampRow>;

export const Default: Story = {};

export const Zero: Story = {
  args: { current: 0 },
};

export const HalfComplete: Story = {
  args: { current: 3, total: 5 },
};

export const AllComplete: Story = {
  args: { current: 5, total: 5 },
};

export const LargeGrid: Story = {
  args: { current: 3, total: 12, stampSize: "md" },
  decorators: [(Story) => <div className="w-96 p-4 bg-bg-surface rounded-md"><Story /></div>],
};

export const SmallSize: Story = {
  args: { current: 2, total: 5, stampSize: "sm" },
};

export const NoProgress: Story = {
  args: { showProgress: false, showCount: false },
};

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-8 p-4 w-80">
      {[
        { label: "未取得（0/5）",   current: 0 },
        { label: "途中（2/5）",     current: 2 },
        { label: "全取得（5/5）",   current: 5 },
      ].map(({ label, current }) => (
        <div key={current}>
          <p className="text-caption text-text-sub mb-2">{label}</p>
          <StampRow current={current} total={5} />
        </div>
      ))}
    </div>
  ),
};
