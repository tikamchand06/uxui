import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronsUpDownIcon } from "lucide-react";
import { Button } from "./button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./collapsible";

const meta: Meta<typeof Collapsible> = {
  title: "Data Display/Collapsible",
  component: Collapsible,
};
export default meta;

type Story = StoryObj<typeof Collapsible>;

const tasks = ["Find the pricing page", "Start a free trial", "Invite a teammate"];

export const Default: Story = {
  render: (args) => (
    <Collapsible {...args} className="flex w-80 flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium">Onboarding study · 4 tasks</span>
        <CollapsibleTrigger render={<Button variant="ghost" size="icon" aria-label="Toggle tasks" />}>
          <ChevronsUpDownIcon />
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-4 py-2 text-sm">Create an account</div>
      <CollapsibleContent className="flex flex-col gap-2">
        {tasks.map((t) => (
          <div key={t} className="rounded-md border px-4 py-2 text-sm">
            {t}
          </div>
        ))}
      </CollapsibleContent>
    </Collapsible>
  ),
};

export const Open: Story = {
  ...Default,
  args: { defaultOpen: true },
};
