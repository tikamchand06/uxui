import type { Meta, StoryObj } from "@storybook/react-vite";
import { BotIcon } from "lucide-react";
import { Bubble, BubbleContent } from "./bubble";
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from "./message";

const meta: Meta<typeof Message> = {
  title: "Chat/Message",
  component: Message,
  args: { align: "start" },
  argTypes: { align: { control: "select", options: ["start", "end"] } },
};
export default meta;

type Story = StoryObj<typeof Message>;

export const Default: Story = {
  render: (args) => (
    <div className="w-[32rem]">
      <Message {...args}>
        <MessageAvatar className="size-8">
          <BotIcon className="size-4" aria-hidden />
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Research assistant</MessageHeader>
          <Bubble variant="muted">
            <BubbleContent>I found three recurring issues in the onboarding sessions.</BubbleContent>
          </Bubble>
          <MessageFooter>10:42 AM</MessageFooter>
        </MessageContent>
      </Message>
    </div>
  ),
};

export const Conversation: Story = {
  render: () => (
    <MessageGroup className="w-[32rem] gap-6">
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>Which task had the lowest success rate?</BubbleContent>
          </Bubble>
          <MessageFooter>Read</MessageFooter>
        </MessageContent>
      </Message>
      <Message>
        <MessageAvatar className="size-8">
          <BotIcon className="size-4" aria-hidden />
        </MessageAvatar>
        <MessageContent>
          <Bubble variant="ghost">
            <BubbleContent>
              Applying a promo code: only 3 of 8 participants succeeded. Most missed the collapsed field on the payment
              step.
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
};
