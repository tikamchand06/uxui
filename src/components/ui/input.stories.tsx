import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./input";
import { Label } from "./label";

const meta: Meta<typeof Input> = {
  title: "Data Entry/Input",
  component: Input,
  args: { placeholder: "Enter text" },
  argTypes: { disabled: { control: "boolean" } },
};
export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = { args: { className: "w-72" } };

export const WithLabel: Story = {
  render: (args) => (
    <div className="grid w-72 gap-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" {...args} placeholder="you@company.com" />
    </div>
  ),
};

export const Invalid: Story = { args: { className: "w-72", "aria-invalid": true, defaultValue: "not-an-email" } };
export const Disabled: Story = { args: { className: "w-72", disabled: true } };
export const File: Story = { args: { className: "w-72", type: "file" } };
