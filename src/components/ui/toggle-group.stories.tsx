import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { LayoutGridIcon, ListIcon, MonitorIcon, SmartphoneIcon, TabletIcon } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

const meta: Meta<typeof ToggleGroup> = {
  title: "Data Entry/ToggleGroup",
  component: ToggleGroup,
};
export default meta;

type Story = StoryObj<typeof ToggleGroup>;

export const Default: Story = {
  render: () => (
    <ToggleGroup defaultValue={["grid"]} aria-label="Results view">
      <ToggleGroupItem value="grid" aria-label="Grid view">
        <LayoutGridIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="list" aria-label="List view">
        <ListIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
};

function DeviceFilter() {
  const [value, setValue] = useState<string[]>(["desktop", "mobile"]);
  return (
    <div className="grid gap-2">
      <ToggleGroup multiple variant="outline" spacing={0} value={value} onValueChange={setValue} aria-label="Devices">
        <ToggleGroupItem value="desktop">
          <MonitorIcon /> Desktop
        </ToggleGroupItem>
        <ToggleGroupItem value="tablet">
          <TabletIcon /> Tablet
        </ToggleGroupItem>
        <ToggleGroupItem value="mobile">
          <SmartphoneIcon /> Mobile
        </ToggleGroupItem>
      </ToggleGroup>
      <p className="text-sm text-muted-foreground">Showing recordings from {value.join(", ") || "no devices"}.</p>
    </div>
  );
}

export const Multiple: Story = {
  render: () => <DeviceFilter />,
};

export const Vertical: Story = {
  render: () => (
    <ToggleGroup orientation="vertical" variant="outline" size="sm" defaultValue={["all"]} aria-label="Response status">
      <ToggleGroupItem value="all">All responses</ToggleGroupItem>
      <ToggleGroupItem value="complete">Complete</ToggleGroupItem>
      <ToggleGroupItem value="partial">Partial</ToggleGroupItem>
      <ToggleGroupItem value="flagged" disabled>
        Flagged
      </ToggleGroupItem>
    </ToggleGroup>
  ),
};
