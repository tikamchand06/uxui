import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "./label";
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "./native-select";

const meta: Meta<typeof NativeSelect> = {
  title: "Data Entry/NativeSelect",
  component: NativeSelect,
};
export default meta;

type Story = StoryObj<typeof NativeSelect>;

export const Default: Story = {
  render: () => (
    <div className="grid w-56 gap-2">
      <Label htmlFor="device">Participant device</Label>
      <NativeSelect id="device" defaultValue="">
        <NativeSelectOption value="" disabled>
          Select a device
        </NativeSelectOption>
        <NativeSelectOption value="desktop">Desktop</NativeSelectOption>
        <NativeSelectOption value="mobile">Mobile</NativeSelectOption>
        <NativeSelectOption value="tablet">Tablet</NativeSelectOption>
      </NativeSelect>
    </div>
  ),
};

export const Grouped: Story = {
  render: () => (
    <NativeSelect aria-label="Study type" defaultValue="survey">
      <NativeSelectOptGroup label="Moderated">
        <NativeSelectOption value="interview">Interview</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Unmoderated">
        <NativeSelectOption value="survey">Survey</NativeSelectOption>
        <NativeSelectOption value="card-sort">Card sort</NativeSelectOption>
        <NativeSelectOption value="tree-test">Tree test</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
};

export const States: Story = {
  render: () => (
    <div className="grid w-56 gap-3">
      <NativeSelect aria-label="Small" size="sm">
        <NativeSelectOption>Small</NativeSelectOption>
      </NativeSelect>
      <NativeSelect aria-label="Invalid" aria-invalid>
        <NativeSelectOption>Invalid</NativeSelectOption>
      </NativeSelect>
      <NativeSelect aria-label="Disabled" disabled>
        <NativeSelectOption>Disabled</NativeSelectOption>
      </NativeSelect>
    </div>
  ),
};
