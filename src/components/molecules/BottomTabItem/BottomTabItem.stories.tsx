import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { MapPin, BookOpen, Gift, Home } from "lucide-react";
import { BottomTabItem } from "./BottomTabItem";

const meta: Meta<typeof BottomTabItem> = {
  title: "Molecules/BottomTabItem",
  component: BottomTabItem,
  tags: ["autodocs"],
  argTypes: {
    label:  { control: "text" },
    active: { control: "boolean" },
    badge:  { control: "number" },
  },
  args: {
    label:  "チェックイン",
    active: false,
    icon:   <MapPin size={22} />,
  },
  decorators: [
    (Story) => (
      <div className="w-24 border border-border rounded-md bg-bg-surface p-1 flex justify-center">
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof BottomTabItem>;

/* ---- 個別ストーリー ---- */
export const Default: Story = {};

export const Active: Story = {
  args: { active: true },
};

export const WithBadge: Story = {
  args: { badge: 3 },
};

export const ActiveWithBadge: Story = {
  args: { active: true, badge: 3 },
};

export const LargeBadge: Story = {
  args: { badge: 100 },
};

/* ---- タブバー全体のプレビュー ---- */
export const FullTabBar: Story = {
  name: "FullTabBar（インタラクティブ）",
  decorators: [(Story) => <Story />],
  render: () => {
    const tabs = [
      { id: "home",     label: "ホーム",       icon: <Home    size={22} /> },
      { id: "checkin",  label: "チェックイン", icon: <MapPin  size={22} /> },
      { id: "stamp",    label: "スタンプ",     icon: <BookOpen size={22} />, badge: 2 },
      { id: "reward",   label: "ご褒美",       icon: <Gift    size={22} /> },
    ] as const;

    const [active, setActive] = useState<string>("checkin");

    return (
      <nav
        className="w-80 flex items-stretch border-t border-border bg-bg-surface"
        role="tablist"
        aria-label="メインナビゲーション"
      >
        {tabs.map((tab) => (
          <BottomTabItem
            key={tab.id}
            label={tab.label}
            icon={tab.icon}
            active={active === tab.id}
            badge={"badge" in tab ? tab.badge : undefined}
            onClick={() => setActive(tab.id)}
          />
        ))}
      </nav>
    );
  },
};

/* ---- すべての状態を横並び ---- */
export const AllStates: Story = {
  decorators: [(Story) => <Story />],
  render: () => (
    <div className="flex items-stretch border border-border rounded-md bg-bg-surface overflow-hidden w-72">
      <BottomTabItem label="デフォルト"  icon={<MapPin   size={22} />} active={false} />
      <BottomTabItem label="アクティブ"  icon={<BookOpen size={22} />} active={true}  />
      <BottomTabItem label="バッジ"      icon={<Gift     size={22} />} badge={5}      />
      <BottomTabItem label="両方"        icon={<Home     size={22} />} active={true} badge={1} />
    </div>
  ),
};
