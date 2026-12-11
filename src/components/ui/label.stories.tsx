import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./checkbox";
import { Label } from "./label";

const meta: Meta<typeof Label> = {
  title: "Data Entry/Label",
  component: Label,
  args: { children: "Label" },
};
export default meta;

type Story = StoryObj<typeof Label>;

export const Default: Story = {};

export const WithControl: Story = {
  render: () => (
    <Label>
      <Checkbox />
      Accept terms and conditions
    </Label>
  ),
};
