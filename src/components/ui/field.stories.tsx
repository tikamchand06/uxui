import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "./field";
import { Input } from "./input";
import { Switch } from "./switch";
import { Textarea } from "./textarea";

const meta: Meta<typeof Field> = {
  title: "Data Entry/Field",
  component: Field,
};
export default meta;

type Story = StoryObj<typeof Field>;

export const Default: Story = {
  render: () => (
    <Field className="w-80">
      <FieldLabel htmlFor="study-name">Study name</FieldLabel>
      <Input id="study-name" placeholder="Checkout flow test" />
      <FieldDescription>Participants won't see this name.</FieldDescription>
    </Field>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field className="w-80" data-invalid>
      <FieldLabel htmlFor="participant-count">Participants</FieldLabel>
      <Input id="participant-count" type="number" defaultValue={0} aria-invalid />
      <FieldError>Recruit at least 5 participants.</FieldError>
    </Field>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <FieldGroup className="w-96">
      <Field orientation="horizontal">
        <Checkbox id="record-screen" defaultChecked />
        <FieldContent>
          <FieldLabel htmlFor="record-screen">Record screen</FieldLabel>
          <FieldDescription>Capture the participant's screen during each task.</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="think-aloud">Think-aloud prompts</FieldLabel>
          <FieldDescription>Remind participants to speak their thoughts.</FieldDescription>
        </FieldContent>
        <Switch id="think-aloud" />
      </Field>
    </FieldGroup>
  ),
};

export const Form: Story = {
  render: () => (
    <FieldSet className="w-96">
      <FieldLegend>Screener survey</FieldLegend>
      <FieldDescription>Filter participants before they join the study.</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="screener-title">Title</FieldLabel>
          <Input id="screener-title" defaultValue="Online shopping habits" />
        </Field>
        <FieldSeparator />
        <Field>
          <FieldLabel htmlFor="screener-intro">Introduction</FieldLabel>
          <Textarea id="screener-intro" placeholder="Tell participants what to expect" />
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
};
