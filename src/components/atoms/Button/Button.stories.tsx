import type { Meta, StoryObj } from "@storybook/react";
import { MapPin, Star } from "lucide-react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "ghost", "danger"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    fullWidth: { control: "boolean" },
    disabled:  { control: "boolean" },
    loading:   { control: "boolean" },
    children:  { control: "text" },
  },
  args: {
    children: "ボタン",
    variant:  "primary",
    size:     "md",
    fullWidth: false,
    disabled:  false,
    loading:   false,
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

/* ---- 基本 ---- */
export const Default: Story = {};

export const Secondary: Story = { args: { variant: "secondary" } };

export const Ghost: Story = { args: { variant: "ghost" } };

export const Danger: Story = { args: { variant: "danger", children: "削除する" } };

/* ---- サイズ ---- */
export const Small: Story = { args: { size: "sm", children: "小" } };

export const Large: Story = { args: { size: "lg", children: "大きなボタン" } };

/* ---- 状態 ---- */
export const Disabled: Story = { args: { disabled: true } };

export const Loading: Story = { args: { loading: true } };

export const FullWidth: Story = {
  args: { fullWidth: true },
  decorators: [(Story) => <div className="w-80"><Story /></div>],
};

/* ---- アイコン付き ---- */
export const WithIcon: Story = {
  args: { icon: <MapPin size={16} />, children: "チェックイン" },
};

/* ---- すべてのVariantを並べる ---- */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 p-4">
      <Button variant="primary" icon={<MapPin size={16} />}>チェックイン</Button>
      <Button variant="secondary">セカンダリ</Button>
      <Button variant="ghost">ゴースト</Button>
      <Button variant="danger">削除</Button>
      <Button variant="primary" size="sm">小</Button>
      <Button variant="primary" size="lg" icon={<Star size={18} />}>大</Button>
      <Button variant="primary" disabled>無効</Button>
      <Button variant="primary" loading>処理中</Button>
    </div>
  ),
};
