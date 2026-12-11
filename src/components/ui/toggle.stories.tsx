import type { Meta, StoryObj } from "@storybook/react-vite";
import { BookmarkIcon, BoldIcon, ItalicIcon } from "lucide-react";
import { Toggle } from "./toggle";

const meta: Meta<typeof Toggle> = {
  title: "Data Entry/Toggle",
  component: Toggle,
  args: { children: "Highlights only", "aria-label": "Highlights only" },
  argTypes: {
    variant: { control: "select", options: ["default", "outline"] },
    size: { control: "select", options: ["sm", "default", "lg"] },
    disabled: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<typeof Toggle>;

export const Default: Story = {};

export const Outline: Story = {
  render: () => (
    <Toggle variant="outline" aria-label="Bookmark recording" defaultPressed>
      <BookmarkIcon /> Bookmark
    </Toggle>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle size="sm" aria-label="Bold">
        <BoldIcon />
      </Toggle>
      <Toggle aria-label="Italic">
        <ItalicIcon />
      </Toggle>
      <Toggle size="lg" aria-label="Bookmark">
        <BookmarkIcon />
      </Toggle>
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
};
