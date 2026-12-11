import type { Meta, StoryObj } from "@storybook/react-vite";
import { ClockIcon, SparklesIcon } from "lucide-react";
import { Marker, MarkerContent, MarkerIcon } from "./marker";

const meta: Meta<typeof Marker> = {
  title: "Chat/Marker",
  component: Marker,
  args: { variant: "default" },
  argTypes: { variant: { control: "select", options: ["default", "separator", "border"] } },
};
export default meta;

type Story = StoryObj<typeof Marker>;

export const Default: Story = {
  render: (args) => (
    <div className="w-[32rem]">
      <Marker {...args}>
        <MarkerIcon>
          <SparklesIcon />
        </MarkerIcon>
        <MarkerContent>Assistant analyzed 8 session recordings</MarkerContent>
      </Marker>
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex w-[32rem] flex-col gap-6">
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <ClockIcon />
        </MarkerIcon>
        <MarkerContent>Conversation resumed after 3 days</MarkerContent>
      </Marker>
      <Marker>
        <MarkerContent>
          Context reset. <a href="#history">View earlier messages</a>
        </MarkerContent>
      </Marker>
    </div>
  ),
};
