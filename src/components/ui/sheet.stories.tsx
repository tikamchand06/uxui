import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";
import { Input } from "./input";
import { Label } from "./label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./sheet";

const meta: Meta<typeof Sheet> = {
  title: "Feedback/Sheet",
  component: Sheet,
};
export default meta;

type Story = StoryObj<typeof Sheet>;

type Side = "top" | "right" | "bottom" | "left";

const Example = ({ side = "right", label }: { side?: Side; label: string }) => (
  <Sheet>
    <SheetTrigger render={<Button variant="outline" />}>{label}</SheetTrigger>
    <SheetContent side={side}>
      <SheetHeader>
        <SheetTitle>Study settings</SheetTitle>
        <SheetDescription>Changes apply to participants who join after you save.</SheetDescription>
      </SheetHeader>
      <div className="grid gap-2 px-4">
        <Label htmlFor={`target-${side}`}>Target participants</Label>
        <Input id={`target-${side}`} type="number" defaultValue={20} />
      </div>
      <SheetFooter>
        <Button>Save changes</Button>
        <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
      </SheetFooter>
    </SheetContent>
  </Sheet>
);

export const Default: Story = { render: () => <Example label="Edit settings" /> };

export const Sides: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(["top", "right", "bottom", "left"] as const).map((s) => (
        <Example key={s} side={s} label={`Open ${s}`} />
      ))}
    </div>
  ),
};
