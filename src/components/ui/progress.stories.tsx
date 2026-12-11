import type { Meta, StoryObj } from "@storybook/react-vite";
import { Progress, ProgressLabel, ProgressValue } from "./progress";

const meta: Meta<typeof Progress> = {
  title: "Feedback/Progress",
  component: Progress,
  args: { value: 60 },
};
export default meta;

type Story = StoryObj<typeof Progress>;

export const Default: Story = {
  render: (args) => <Progress {...args} className="w-80" aria-label="Study completion" />,
};

export const WithLabel: Story = {
  args: { value: 72 },
  render: (args) => (
    <Progress {...args} className="w-80">
      <ProgressLabel>Participants completed</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
};

export const Indeterminate: Story = {
  args: { value: null },
  render: (args) => (
    <Progress {...args} className="w-80">
      <ProgressLabel>Recruiting participants</ProgressLabel>
    </Progress>
  ),
};

export const TaskSuccess: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      {[
        { task: "Find a product", value: 92 },
        { task: "Apply a coupon", value: 64 },
        { task: "Complete checkout", value: 78 },
      ].map((t) => (
        <Progress key={t.task} value={t.value}>
          <ProgressLabel>{t.task}</ProgressLabel>
          <ProgressValue />
        </Progress>
      ))}
    </div>
  ),
};
