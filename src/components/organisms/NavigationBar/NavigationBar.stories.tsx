import type { Meta, StoryObj } from "@storybook/react";
import { NavigationBar } from "./NavigationBar";

const meta: Meta<typeof NavigationBar> = {
  title: "Organisms/NavigationBar",
  component: NavigationBar,
  tags: ["autodocs"],
  argTypes: {
    title:             { control: "text" },
    showBack:          { control: "boolean" },
    showNotification:  { control: "boolean" },
    notificationCount: { control: "number" },
  },
  args: {
    title:            "チェックイン",
    showBack:         false,
    showNotification: false,
  },
  decorators: [(Story) => <div className="w-80 border border-border rounded-md overflow-hidden"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof NavigationBar>;

export const Default: Story = {};

export const WithBack: Story = {
  args: { showBack: true, onBack: () => alert("戻る") },
};

export const WithNotification: Story = {
  args: { showNotification: true, onNotification: () => alert("通知") },
};

export const WithBadge: Story = {
  args: {
    showNotification:  true,
    notificationCount: 3,
    onNotification:    () => alert("通知"),
  },
};

export const WithBackAndNotification: Story = {
  args: {
    showBack:          true,
    onBack:            () => alert("戻る"),
    showNotification:  true,
    notificationCount: 5,
    onNotification:    () => alert("通知"),
  },
};

export const AllPatterns: Story = {
  render: () => (
    <div className="flex flex-col gap-0 w-80 border border-border rounded-md overflow-hidden divide-y divide-border">
      <NavigationBar title="スタンプラリー" />
      <NavigationBar title="チェックイン" showBack onBack={() => {}} />
      <NavigationBar title="スタンプ帳"   showNotification onNotification={() => {}} />
      <NavigationBar title="ご褒美"       showBack showNotification notificationCount={2} />
    </div>
  ),
};
