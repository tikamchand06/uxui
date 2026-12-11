import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "./bubble";

const meta: Meta<typeof Bubble> = {
  title: "Chat/Bubble",
  component: Bubble,
  args: { variant: "default", align: "start" },
  argTypes: {
    variant: { control: "select", options: ["default", "secondary", "muted", "tinted", "outline", "ghost", "destructive"] },
    align: { control: "select", options: ["start", "end"] },
  },
};
export default meta;

type Story = StoryObj<typeof Bubble>;

export const Default: Story = {
  render: (args) => (
    <div className="flex w-[32rem] flex-col">
      <Bubble {...args}>
        <BubbleContent>Can you summarize the checkout study findings?</BubbleContent>
      </Bubble>
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <BubbleGroup className="w-[32rem]">
      {(["default", "secondary", "muted", "tinted", "outline", "ghost", "destructive"] as const).map((v, i) => (
        <Bubble key={v} variant={v} align={i % 2 ? "end" : "start"}>
          <BubbleContent>{v} bubble</BubbleContent>
        </Bubble>
      ))}
    </BubbleGroup>
  ),
};

export const WithReactions: Story = {
  render: () => (
    <BubbleGroup className="w-[32rem] gap-6">
      <Bubble variant="muted">
        <BubbleContent>7 of 8 participants completed the task in under two minutes.</BubbleContent>
        <BubbleReactions>
          <span role="img" aria-label="thumbs up">
            👍
          </span>
        </BubbleReactions>
      </Bubble>
      <Bubble align="end">
        <BubbleContent render={<button type="button" />}>Show me the outlier session</BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
};
