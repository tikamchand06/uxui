import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./checkbox";
import { Label } from "./label";

const meta: Meta<typeof Checkbox> = {
  title: "Data Entry/Checkbox",
  component: Checkbox,
  argTypes: { disabled: { control: "boolean" } },
};
export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Default: Story = { args: { "aria-label": "Accept terms" } };

export const States: Story = {
  render: () => (
    <div className="grid gap-3">
      <Label>
        <Checkbox /> Unchecked
      </Label>
      <Label>
        <Checkbox defaultChecked /> Checked
      </Label>
      <Label>
        <Checkbox indeterminate /> Indeterminate
      </Label>
      <Label>
        <Checkbox disabled /> Disabled
      </Label>
    </div>
  ),
};
