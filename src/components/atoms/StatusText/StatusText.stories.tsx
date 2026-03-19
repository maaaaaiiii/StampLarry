import type { Meta, StoryObj } from "@storybook/react";
import { StatusText } from "./StatusText";

const meta: Meta<typeof StatusText> = {
  title: "Atoms/StatusText",
  component: StatusText,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["success", "error", "info", "warning"],
    },
    showIcon: { control: "boolean" },
    children: { control: "text" },
  },
  args: { variant: "success", children: "スタンプをゲット！", showIcon: true },
};
export default meta;
type Story = StoryObj<typeof StatusText>;

export const Success: Story = {};
export const Error:   Story = { args: { variant: "error",   children: "このスポットから離れすぎています" } };
export const Info:    Story = { args: { variant: "info",    children: "近くのスポットを探しています" } };
export const Warning: Story = { args: { variant: "warning", children: "GPSの精度が低い可能性があります" } };
export const NoIcon:  Story = { args: { showIcon: false } };

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-3 p-4">
      <StatusText variant="success">スタンプをゲット！</StatusText>
      <StatusText variant="error">このスポットから離れすぎています</StatusText>
      <StatusText variant="info">近くのスポットを探しています</StatusText>
      <StatusText variant="warning">GPSの精度が低い可能性があります</StatusText>
    </div>
  ),
};
