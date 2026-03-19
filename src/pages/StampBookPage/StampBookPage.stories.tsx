import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { StampBookPage } from "./StampBookPage";
import { MobileShell }   from "@/components/layout/MobileShell";
import { BottomTabBar }  from "@/components/organisms/BottomTabBar/BottomTabBar";

const meta: Meta<typeof StampBookPage> = {
  title: "Pages/StampBookPage",
  component: StampBookPage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    viewport: { defaultViewport: "mobile1" },
  },
  decorators: [
    (Story) => (
      <MobileShell
        showFrame
        tabBar={<BottomTabBar activeTab="stamp" onTabChange={() => {}} />}
      >
        <Story />
      </MobileShell>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof StampBookPage>;

export const Default: Story = {
  args: { stampCurrent: 3 },
};

export const NoStamps: Story = {
  args: { stampCurrent: 0 },
};

export const HalfComplete: Story = {
  args: { stampCurrent: 6 },
};

export const NearlyComplete: Story = {
  args: { stampCurrent: 11 },
};

export const AllComplete: Story = {
  args: { stampCurrent: 12 },
};
