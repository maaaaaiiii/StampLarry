import type { Meta, StoryObj } from "@storybook/react";
import { Search, MapPin } from "lucide-react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Atoms/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    label:       { control: "text" },
    helperText:  { control: "text" },
    placeholder: { control: "text" },
    error:       { control: "boolean" },
    disabled:    { control: "boolean" },
  },
  args: {
    label:       "ラベル",
    placeholder: "入力してください",
    error:       false,
    disabled:    false,
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const WithHelper: Story = {
  args: { helperText: "ヘルパーテキスト" },
};

export const ErrorState: Story = {
  args: {
    label:      "場所",
    placeholder: "入力してください",
    helperText:  "場所は必須です",
    error:       true,
    defaultValue: "",
  },
};

export const WithLeadingIcon: Story = {
  args: {
    label:       "スポットを検索",
    placeholder: "スポットを検索...",
    leadingIcon: <Search size={16} />,
  },
};

export const WithTrailingIcon: Story = {
  args: {
    label:        "場所",
    placeholder:  "スポットを検索...",
    leadingIcon:  <MapPin size={16} />,
  },
};

export const Email: Story = {
  args: {
    label:       "メール",
    type:        "email",
    placeholder: "you@example.com",
    helperText:  "ヘルパーテキスト",
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "無効な入力" },
};

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-4 max-w-sm">
      <Input label="デフォルト" placeholder="入力してください" />
      <Input label="アイコン付き" placeholder="スポットを検索..." leadingIcon={<Search size={16} />} />
      <Input label="エラー" placeholder="入力してください" error helperText="場所は必須です" />
      <Input label="ヘルパー" placeholder="入力してください" helperText="補足説明テキスト" />
      <Input label="無効" placeholder="入力できません" disabled />
    </div>
  ),
};
