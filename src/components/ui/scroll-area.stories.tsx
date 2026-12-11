import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScrollArea, ScrollBar } from "./scroll-area";
import { Separator } from "./separator";

const meta: Meta<typeof ScrollArea> = {
  title: "Layout/ScrollArea",
  component: ScrollArea,
};
export default meta;

type Story = StoryObj<typeof ScrollArea>;

const participants = Array.from({ length: 40 }, (_, i) => `P-${String(i + 1).padStart(3, "0")}`);
const studies = [
  "Checkout flow test",
  "Onboarding survey",
  "Navigation tree test",
  "Pricing page card sort",
  "Search usability",
  "Mobile settings test",
  "Dashboard first click",
];

export const Default: Story = {
  render: () => (
    <ScrollArea className="h-72 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="mb-4 text-sm font-medium">Participants</h4>
        {participants.map((p) => (
          <div key={p}>
            <div className="text-sm">{p}</div>
            <Separator className="my-2" />
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <ScrollArea className="w-96 rounded-md border whitespace-nowrap">
      <div className="flex w-max gap-4 p-4">
        {studies.map((s) => (
          <div key={s} className="flex h-24 w-40 items-end rounded-md bg-muted p-3 text-sm font-medium">
            {s}
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
};
