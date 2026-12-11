import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "./label";
import { Textarea } from "./textarea";

const meta: Meta<typeof Textarea> = {
  title: "Data Entry/Textarea",
  component: Textarea,
  args: { "aria-label": "Task instructions", placeholder: "Describe what participants should do" },
  argTypes: { disabled: { control: "boolean" } },
};
export default meta;

type Story = StoryObj<typeof Textarea>;

export const Default: Story = {};

export const WithLabel: Story = {
  render: () => (
    <div className="grid w-96 gap-2">
      <Label htmlFor="task-instructions">Task instructions</Label>
      <Textarea id="task-instructions" placeholder="Find a pair of running shoes under $100 and add them to your cart." />
      <p className="text-sm text-muted-foreground">Shown to participants before the task starts.</p>
    </div>
  ),
};

export const Invalid: Story = {
  args: { "aria-invalid": true, defaultValue: "" },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "This study has ended. Responses can no longer be edited." },
};
