import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Atoms/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "accent", "success", "warning", "danger", "outline"],
    },
    count: { control: "number" },
  },
  args: { variant: "primary", count: 3 },
};
export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {};
export const Accent: Story   = { args: { variant: "accent",  count: 5 } };
export const Success: Story  = { args: { variant: "success", count: 12 } };
export const Danger: Story   = { args: { variant: "danger",  count: 1 } };
export const Outline: Story  = { args: { variant: "outline", children: "未訪問" } };

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 p-4">
      {(["primary","accent","success","warning","danger","outline"] as const).map((v) => (
        <Badge key={v} variant={v}>{v}</Badge>
      ))}
    </div>
  ),
};
