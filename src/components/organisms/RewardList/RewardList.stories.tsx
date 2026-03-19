import type { Meta, StoryObj } from "@storybook/react";
import { RewardList } from "./RewardList";
import type { Reward } from "@/types/molecules";

const rewards: Reward[] = [
  {
    id: "r1",
    title: "抹茶ラテ無料券",
    requiredStamps: 5,
    remaining: 10,
    imageUrl: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=112&h=112&fit=crop",
  },
  {
    id: "r2",
    title: "和菓子詰め合わせ",
    requiredStamps: 8,
    remaining: 3,
    imageUrl: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=112&h=112&fit=crop",
  },
  {
    id: "r3",
    title: "限定ツアーご招待",
    requiredStamps: 12,
    imageUrl: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=112&h=112&fit=crop",
  },
];

const meta: Meta<typeof RewardList> = {
  title: "Organisms/RewardList",
  component: RewardList,
  tags: ["autodocs"],
  argTypes: {
    currentStamps: { control: { type: "range", min: 0, max: 12 } },
    totalStamps:   { control: "number" },
    title:         { control: "text" },
  },
  args: {
    rewards,
    currentStamps: 3,
    totalStamps:   12,
    claimedIds:    [],
  },
  decorators: [(Story) => <div className="w-80 p-4"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof RewardList>;

export const AllLocked: Story = {};

export const FirstUnlocked: Story = {
  args: {
    currentStamps: 5,
    onRewardClick: (r) => alert(`${r.title}を受け取る`),
  },
};

export const TwoUnlocked: Story = {
  args: {
    currentStamps: 8,
    onRewardClick: (r) => alert(`${r.title}を受け取る`),
  },
};

export const FirstClaimed: Story = {
  args: {
    currentStamps: 8,
    claimedIds:    ["r1"],
    onRewardClick: (r) => alert(`${r.title}を受け取る`),
  },
};

export const AllComplete: Story = {
  args: {
    currentStamps: 12,
    claimedIds:    ["r1", "r2", "r3"],
  },
};

export const Empty: Story = {
  args: { rewards: [] },
};

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-10 p-4 w-80">
      <div>
        <p className="text-caption text-text-sub mb-2">全ロック（3/12）</p>
        <RewardList rewards={rewards} currentStamps={3} totalStamps={12} />
      </div>
      <div>
        <p className="text-caption text-text-sub mb-2">1件受取可能（5/12）</p>
        <RewardList rewards={rewards} currentStamps={5} totalStamps={12}
          onRewardClick={(r) => alert(r.title)} />
      </div>
      <div>
        <p className="text-caption text-text-sub mb-2">1件受取済み（8/12）</p>
        <RewardList rewards={rewards} currentStamps={8} totalStamps={12}
          claimedIds={["r1"]} onRewardClick={(r) => alert(r.title)} />
      </div>
      <div>
        <p className="text-caption text-text-sub mb-2">全達成・全受取済み</p>
        <RewardList rewards={rewards} currentStamps={12} totalStamps={12}
          claimedIds={["r1", "r2", "r3"]} />
      </div>
    </div>
  ),
};
