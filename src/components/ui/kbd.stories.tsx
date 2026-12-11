import type { Meta, StoryObj } from "@storybook/react-vite";
import { Kbd, KbdGroup } from "./kbd";

const meta: Meta<typeof Kbd> = {
  title: "Data Display/Kbd",
  component: Kbd,
};
export default meta;

type Story = StoryObj<typeof Kbd>;

export const Default: Story = {
  render: () => <Kbd>⌘K</Kbd>,
};

export const Group: Story = {
  render: () => (
    <p className="text-sm text-muted-foreground">
      Press{" "}
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <span>+</span>
        <Kbd>Shift</Kbd>
        <span>+</span>
        <Kbd>N</Kbd>
      </KbdGroup>{" "}
      to create a new study.
    </p>
  ),
};

export const Shortcuts: Story = {
  render: () => (
    <dl className="grid w-72 grid-cols-[1fr_auto] gap-y-2 text-sm">
      <dt>Play / pause recording</dt>
      <dd><Kbd>Space</Kbd></dd>
      <dt>Add highlight</dt>
      <dd><Kbd>H</Kbd></dd>
      <dt>Next participant</dt>
      <dd><KbdGroup><Kbd>⌘</Kbd><Kbd>→</Kbd></KbdGroup></dd>
    </dl>
  ),
};
