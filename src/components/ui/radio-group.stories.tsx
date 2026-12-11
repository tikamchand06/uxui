import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Field, FieldContent, FieldDescription, FieldLabel, FieldLegend, FieldSet } from "./field";
import { Label } from "./label";
import { RadioGroup, RadioGroupItem } from "./radio-group";

const meta: Meta<typeof RadioGroup> = {
  title: "Data Entry/RadioGroup",
  component: RadioGroup,
};
export default meta;

type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="unmoderated" aria-label="Session format">
      <Label>
        <RadioGroupItem value="unmoderated" /> Unmoderated
      </Label>
      <Label>
        <RadioGroupItem value="moderated" /> Moderated
      </Label>
      <Label>
        <RadioGroupItem value="hybrid" disabled /> Hybrid
      </Label>
    </RadioGroup>
  ),
};

function ControlledRadio() {
  const [value, setValue] = useState<unknown>("weekly");
  return (
    <FieldSet className="w-80">
      <FieldLegend variant="label">Results digest</FieldLegend>
      <RadioGroup value={value} onValueChange={setValue}>
        {[
          { value: "daily", label: "Daily", hint: "A summary every morning." },
          { value: "weekly", label: "Weekly", hint: "Every Monday at 9:00." },
          { value: "never", label: "Never", hint: "Only notify when a study ends." },
        ].map((o) => (
          <Field key={o.value} orientation="horizontal">
            <RadioGroupItem id={`digest-${o.value}`} value={o.value} />
            <FieldContent>
              <FieldLabel htmlFor={`digest-${o.value}`}>{o.label}</FieldLabel>
              <FieldDescription>{o.hint}</FieldDescription>
            </FieldContent>
          </Field>
        ))}
      </RadioGroup>
    </FieldSet>
  );
}

export const WithDescriptions: Story = {
  render: () => <ControlledRadio />,
};

export const Disabled: Story = {
  render: () => (
    <RadioGroup defaultValue="desktop" disabled aria-label="Device">
      <Label>
        <RadioGroupItem value="desktop" /> Desktop
      </Label>
      <Label>
        <RadioGroupItem value="mobile" /> Mobile
      </Label>
    </RadioGroup>
  ),
};
