import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Label } from "./label";
import { Slider } from "./slider";

const meta: Meta<typeof Slider> = {
  title: "Data Entry/Slider",
  component: Slider,
};
export default meta;

type Story = StoryObj<typeof Slider>;

export const Default: Story = {
  render: () => <Slider aria-label="Volume" defaultValue={[60]} className="w-72" />,
};

function AgeRange() {
  const [value, setValue] = useState<number | readonly number[]>([25, 45]);
  const [min, max] = value as number[];
  return (
    <div className="grid w-72 gap-3">
      <div className="flex justify-between text-sm">
        <Label>Participant age</Label>
        <span className="text-muted-foreground">
          {min}–{max}
        </span>
      </div>
      <Slider aria-label="Participant age" value={value} onValueChange={setValue} min={18} max={70} />
    </div>
  );
}

export const Range: Story = {
  render: () => <AgeRange />,
};

export const Disabled: Story = {
  render: () => <Slider aria-label="Sample size" defaultValue={[30]} disabled className="w-72" />,
};

export const Vertical: Story = {
  render: () => <Slider aria-label="Playback speed" defaultValue={[50]} orientation="vertical" className="h-40" />,
};
