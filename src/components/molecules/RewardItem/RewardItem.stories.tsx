import type { Meta, StoryObj } from "@storybook/react";
import { RewardItem } from "./RewardItem";
import type { Reward } from "@/types/molecules";

/* ---- ダミーデータ ---- */
const rewardMatcha: Reward = {
  id: "r1",
  title: "抹茶ラテ無料券",
  requiredStamps: 5,
  remaining: 10,
  imageUrl: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=112&h=112&fit=crop",
};
const rewardSweets: Reward = {
  id: "r2",
  title: "和菓子詰め合わせ",
  requiredStamps: 8,
  remaining: 3,
  imageUrl: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=112&h=112&fit=crop",
};
const rewardTour: Reward = {
  id: "r3",
  title: "限定ツアーご招待",
  requiredStamps: 12,
  imageUrl: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=112&h=112&fit=crop",
};

const meta: Meta<typeof RewardItem> = {
  title: "Molecules/RewardItem",
  component: RewardItem,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["locked", "unlocked", "claimed"],
    },
    currentStamps: { control: { type: "range", min: 0, max: 12 } },
  },
  args: {
    reward: rewardMatcha,
    variant: "locked",
    currentStamps: 3,
  },
  decorators: [(Story) => <div className="w-80 p-4 flex flex-col gap-3"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof RewardItem>;

/* ---- 個別ストーリー ---- */
export const Locked: Story = {
  args: { variant: "locked", currentStamps: 3 },
};

export const Unlocked: Story = {
  args: { variant: "unlocked", currentStamps: 5 },
};

export const Claimed: Story = {
  args: { variant: "claimed" },
};

export const WithoutImage: Story = {
  args: {
    reward: { ...rewardMatcha, imageUrl: undefined },
    variant: "locked",
  },
};

export const NoRemaining: Story = {
  args: {
    reward: { ...rewardTour, remaining: undefined },
    variant: "locked",
    currentStamps: 3,
  },
};

export const Interactive: Story = {
  args: {
    variant: "unlocked",
    currentStamps: 5,
    onClick: () => alert("報酬を受け取る"),
  },
};

/* ---- ご褒美リスト（画面再現） ---- */
export const RewardList: Story = {
  render: () => {
    const currentStamps = 5;
    return (
      <div className="w-80 p-4 bg-bg-base rounded-lg flex flex-col gap-3">
        <p className="text-h2 text-text-main font-bold">獲得できるご褒美</p>
        <RewardItem
          reward={rewardMatcha}
          variant="unlocked"
          currentStamps={currentStamps}
          onClick={() => alert("受取！")}
        />
        <RewardItem
          reward={rewardSweets}
          variant="locked"
          currentStamps={currentStamps}
        />
        <RewardItem
          reward={rewardTour}
          variant="locked"
          currentStamps={currentStamps}
        />
      </div>
    );
  },
};

export const AllStates: Story = {
  render: () => (
    <div className="w-80 p-4 flex flex-col gap-3">
      <p className="text-caption text-text-sub">locked（スタンプ不足）</p>
      <RewardItem reward={rewardMatcha} variant="locked" currentStamps={3} />

      <p className="text-caption text-text-sub mt-2">unlocked（受取可能）</p>
      <RewardItem reward={rewardMatcha} variant="unlocked" currentStamps={5} onClick={() => {}} />

      <p className="text-caption text-text-sub mt-2">claimed（受取済み）</p>
      <RewardItem reward={rewardMatcha} variant="claimed" currentStamps={5} />
    </div>
  ),
};
