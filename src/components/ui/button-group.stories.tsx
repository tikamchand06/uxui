import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronDownIcon, MinusIcon, PlusIcon, SearchIcon } from "lucide-react";
import { Button } from "./button";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "./button-group";
import { Input } from "./input";

const meta: Meta<typeof ButtonGroup> = {
  title: "Data Entry/ButtonGroup",
  component: ButtonGroup,
};
export default meta;

type Story = StoryObj<typeof ButtonGroup>;

export const Default: Story = {
  render: () => (
    <ButtonGroup aria-label="Recording actions">
      <Button variant="outline">Share</Button>
      <Button variant="outline">Download</Button>
      <Button variant="outline">Archive</Button>
    </ButtonGroup>
  ),
};

export const SplitButton: Story = {
  render: () => (
    <ButtonGroup>
      <Button>Launch study</Button>
      <ButtonGroupSeparator />
      <Button size="icon" aria-label="More launch options">
        <ChevronDownIcon />
      </Button>
    </ButtonGroup>
  ),
};

export const WithInput: Story = {
  render: () => (
    <div className="grid gap-4">
      <ButtonGroup className="w-80">
        <Input aria-label="Search participants" placeholder="Search participants" />
        <Button variant="outline" size="icon" aria-label="Search">
          <SearchIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <ButtonGroupText>Participants</ButtonGroupText>
        <Button variant="outline" size="icon" aria-label="Remove participant">
          <MinusIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="Add participant">
          <PlusIcon />
        </Button>
      </ButtonGroup>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <ButtonGroup orientation="vertical" aria-label="Zoom">
      <Button variant="outline" size="icon" aria-label="Zoom in">
        <PlusIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Zoom out">
        <MinusIcon />
      </Button>
    </ButtonGroup>
  ),
};
