import type { Meta, StoryObj } from "@storybook/react-vite";
import { CopyIcon, SearchIcon, SendIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "./input-group";

const meta: Meta<typeof InputGroup> = {
  title: "Data Entry/InputGroup",
  component: InputGroup,
};
export default meta;

type Story = StoryObj<typeof InputGroup>;

export const Default: Story = {
  render: () => (
    <InputGroup className="w-80">
      <InputGroupInput aria-label="Search recordings" placeholder="Search recordings" />
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
    </InputGroup>
  ),
};

export const WithTextAndButton: Story = {
  render: () => (
    <InputGroup className="w-96">
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Study link" readOnly defaultValue="uxarmy.com/s/checkout-flow" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="icon-xs" aria-label="Copy study link">
          <CopyIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const Textarea: Story = {
  render: () => (
    <InputGroup className="w-96">
      <InputGroupTextarea aria-label="Note" placeholder="Add a note to this recording" />
      <InputGroupAddon align="block-end">
        <InputGroupText>0/280</InputGroupText>
        <InputGroupButton variant="default" size="sm" className="ml-auto">
          <SendIcon /> Post
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const Invalid: Story = {
  render: () => (
    <InputGroup className="w-80">
      <InputGroupInput aria-label="Incentive amount" aria-invalid defaultValue="-5" />
      <InputGroupAddon align="inline-end">USD</InputGroupAddon>
    </InputGroup>
  ),
};
