import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { CheckInPage } from "./CheckInPage";
import { MobileShell } from "@/components/layout/MobileShell";
import { BottomTabBar } from "@/components/organisms/BottomTabBar/BottomTabBar";

const meta: Meta<typeof CheckInPage> = {
  title: "Pages/CheckInPage",
  component: CheckInPage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    viewport: { defaultViewport: "mobile1" },
  },
  decorators: [
    (Story) => (
      <MobileShell
        showFrame
        tabBar={<BottomTabBar activeTab="checkin" onTabChange={() => {}} />}
      >
        <Story />
      </MobileShell>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof CheckInPage>;

export const Default: Story = {
  args: { initialStamps: 2 },
};

export const ZeroStamps: Story = {
  args: { initialStamps: 0 },
};

export const NearlyComplete: Story = {
  args: { initialStamps: 11 },
};

export const AllComplete: Story = {
  args: { initialStamps: 12 },
};
