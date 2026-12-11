import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "./label";
import { Switch } from "./switch";

const meta: Meta<typeof Switch> = {
  title: "Data Entry/Switch",
  component: Switch,
  argTypes: { disabled: { control: "boolean" } },
};
export default meta;

type Story = StoryObj<typeof Switch>;

export const Default: Story = { args: { "aria-label": "Email notifications" } };

export const WithLabel: Story = {
  render: () => (
    <div className="grid gap-3">
      <Label>
        <Switch defaultChecked /> Email notifications
      </Label>
      <Label>
        <Switch disabled /> Disabled
      </Label>
    </div>
  ),
};
