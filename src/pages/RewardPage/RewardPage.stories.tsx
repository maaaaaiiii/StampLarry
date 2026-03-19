import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { RewardPage }   from "./RewardPage";
import { MobileShell }  from "@/components/layout/MobileShell";
import { BottomTabBar } from "@/components/organisms/BottomTabBar/BottomTabBar";

const meta: Meta<typeof RewardPage> = {
  title: "Pages/RewardPage",
  component: RewardPage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    viewport: { defaultViewport: "mobile1" },
  },
  decorators: [
    (Story) => (
      <MobileShell
        showFrame
        tabBar={<BottomTabBar activeTab="reward" onTabChange={() => {}} />}
      >
        <Story />
      </MobileShell>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof RewardPage>;

export const AllLocked: Story = {
  args: { stampCurrent: 3 },
};

export const FirstUnlocked: Story = {
  args: { stampCurrent: 5 },
};

export const TwoUnlocked: Story = {
  args: { stampCurrent: 8 },
};

export const AllUnlocked: Story = {
  args: { stampCurrent: 12 },
};
