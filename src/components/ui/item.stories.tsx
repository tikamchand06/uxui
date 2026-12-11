import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronRightIcon, ClipboardListIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { Badge } from "./badge";
import { Button } from "./button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemSeparator, ItemTitle } from "./item";

const meta: Meta<typeof Item> = {
  title: "Data Display/Item",
  component: Item,
};
export default meta;

type Story = StoryObj<typeof Item>;

export const Default: Story = {
  render: () => (
    <Item variant="outline" className="w-[28rem]">
      <ItemMedia variant="icon">
        <ClipboardListIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Checkout flow usability test</ItemTitle>
        <ItemDescription>18 of 20 participants completed · 82% task success</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" size="sm">
          View results
        </Button>
      </ItemActions>
    </Item>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex w-[28rem] flex-col gap-4">
      {(["default", "outline", "muted"] as const).map((variant) => (
        <Item key={variant} variant={variant}>
          <ItemContent>
            <ItemTitle>Navigation tree test</ItemTitle>
            <ItemDescription>Variant: {variant}</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </div>
  ),
};

const participants = [
  { name: "Priya Raman", initials: "PR", detail: "Completed 5 of 5 tasks", status: "Completed" },
  { name: "Marcus Lee", initials: "ML", detail: "Completed 3 of 5 tasks", status: "In progress" },
  { name: "Sofia Kim", initials: "SK", detail: "Dropped off at task 2", status: "Abandoned" },
];

export const ParticipantList: Story = {
  render: () => (
    <ItemGroup className="w-[28rem] gap-0">
      {participants.map((p, i) => (
        <div key={p.name} role="listitem">
          {i > 0 && <ItemSeparator />}
          <Item size="sm" render={<a href="#" />}>
            <ItemMedia>
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt={p.name} />
                <AvatarFallback>{p.initials}</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{p.name}</ItemTitle>
              <ItemDescription>{p.detail}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Badge variant="secondary">{p.status}</Badge>
              <ChevronRightIcon className="size-4" />
            </ItemActions>
          </Item>
        </div>
      ))}
    </ItemGroup>
  ),
};
