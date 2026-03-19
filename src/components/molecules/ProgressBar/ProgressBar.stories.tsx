import type { Meta, StoryObj } from "@storybook/react";
import { ProgressBar } from "./ProgressBar";

const meta: Meta<typeof ProgressBar> = {
  title: "Molecules/ProgressBar",
  component: ProgressBar,
  tags: ["autodocs"],
  argTypes: {
    value:     { control: { type: "range", min: 0, max: 12 } },
    max:       { control: "number" },
    color:     { control: "select", options: ["primary", "accent", "success"] },
    barHeight: { control: "select", options: ["sm", "md", "lg"] },
    showLabel: { control: "boolean" },
    helperText: { control: "text" },
  },
  args: {
    value: 3,
    max: 12,
    color: "primary",
    barHeight: "md",
    showLabel: false,
  },
  decorators: [(Story) => <div className="w-80 p-4"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof ProgressBar>;

export const Default: Story = {};

export const WithLabel: Story = {
  args: { showLabel: true },
};

export const WithHelper: Story = {
  args: {
    showLabel: true,
    helperText: "あと2つで次の報酬を獲得！",
  },
};

export const AccentColor: Story = {
  args: { color: "accent", showLabel: true },
};

export const SuccessColor: Story = {
  args: { value: 12, color: "success", showLabel: true },
};

export const HalfProgress: Story = {
  args: { value: 6, showLabel: true },
};

export const Completed: Story = {
  args: { value: 12, color: "success", showLabel: true, helperText: "全スタンプ達成！おめでとうございます🎉" },
};

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-4 w-80">
      <div>
        <p className="text-caption text-text-sub mb-2">0% 未開始</p>
        <ProgressBar value={0} max={12} showLabel />
      </div>
      <div>
        <p className="text-caption text-text-sub mb-2">25% 途中</p>
        <ProgressBar value={3} max={12} showLabel helperText="あと9つで完了！" />
      </div>
      <div>
        <p className="text-caption text-text-sub mb-2">50% 半分</p>
        <ProgressBar value={6} max={12} showLabel color="accent" />
      </div>
      <div>
        <p className="text-caption text-text-sub mb-2">100% 達成</p>
        <ProgressBar value={12} max={12} showLabel color="success" />
      </div>
    </div>
  ),
};
