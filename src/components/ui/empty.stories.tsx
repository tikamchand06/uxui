import type { Meta, StoryObj } from "@storybook/react-vite";
import { FlaskConicalIcon, SearchXIcon } from "lucide-react";
import { Button } from "./button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./empty";

const meta: Meta<typeof Empty> = {
  title: "Data Display/Empty",
  component: Empty,
};
export default meta;

type Story = StoryObj<typeof Empty>;

export const Default: Story = {
  render: () => (
    <Empty className="w-[28rem] border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FlaskConicalIcon />
        </EmptyMedia>
        <EmptyTitle>No studies yet</EmptyTitle>
        <EmptyDescription>Create your first usability study to start collecting participant feedback.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button>Create study</Button>
          <Button variant="outline">Browse templates</Button>
        </div>
      </EmptyContent>
    </Empty>
  ),
};

export const NoResults: Story = {
  render: () => (
    <Empty className="w-[28rem]">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <SearchXIcon />
        </EmptyMedia>
        <EmptyTitle>No matching participants</EmptyTitle>
        <EmptyDescription>
          Try widening your screener criteria or <a href="#">clear all filters</a>.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
};
