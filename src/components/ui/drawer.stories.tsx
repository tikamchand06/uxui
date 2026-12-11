import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";

const meta: Meta<typeof Drawer> = {
  title: "Feedback/Drawer",
  component: Drawer,
};
export default meta;

type Story = StoryObj<typeof Drawer>;

type Direction = "down" | "up" | "left" | "right";

const Example = ({ direction = "down", label }: { direction?: Direction; label: string }) => (
  <Drawer swipeDirection={direction} showSwipeHandle>
    <DrawerTrigger render={<Button variant="outline" />}>{label}</DrawerTrigger>
    <DrawerContent>
      <DrawerHeader>
        <DrawerTitle>Session notes</DrawerTitle>
        <DrawerDescription>Participant P-014 · Checkout flow test</DrawerDescription>
      </DrawerHeader>
      <div className="p-4 text-sm text-muted-foreground">
        Hesitated on the shipping step for 40 seconds and missed the promo code field.
      </div>
      <DrawerFooter>
        <Button>Save highlight</Button>
        <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
      </DrawerFooter>
    </DrawerContent>
  </Drawer>
);

export const Default: Story = { render: () => <Example label="Open notes" /> };

export const Directions: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(["down", "up", "left", "right"] as const).map((d) => (
        <Example key={d} direction={d} label={`Swipe ${d}`} />
      ))}
    </div>
  ),
};
