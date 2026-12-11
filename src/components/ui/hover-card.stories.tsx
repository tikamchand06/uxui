import type { Meta, StoryObj } from "@storybook/react-vite";
import { CalendarIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { Button } from "./button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card";

const meta: Meta<typeof HoverCard> = {
  title: "Data Display/HoverCard",
  component: HoverCard,
};
export default meta;

type Story = StoryObj<typeof HoverCard>;

export const Default: Story = {
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger render={<Button variant="link" />}>@uxarmy</HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="flex gap-4">
          <Avatar size="lg">
            <AvatarImage src="https://github.com/shadcn.png" alt="UXArmy" />
            <AvatarFallback>UX</AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1">
            <h4 className="text-sm font-semibold">@uxarmy</h4>
            <p className="text-sm">Remote usability testing and user research platform.</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <CalendarIcon className="size-3" />
              Joined March 2019
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
};

export const ParticipantPreview: Story = {
  args: { defaultOpen: true },
  render: (args) => (
    <div className="p-16">
      <HoverCard {...args}>
        <HoverCardTrigger render={<Button variant="link" />}>Participant #12</HoverCardTrigger>
        <HoverCardContent side="right">
          <div className="flex flex-col gap-1">
            <h4 className="text-sm font-semibold">Participant #12</h4>
            <p className="text-sm text-muted-foreground">Singapore · iOS · 28 years</p>
            <p className="text-sm">Completed 5 of 5 tasks in 11m 32s.</p>
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  ),
};
