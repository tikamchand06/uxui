import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { CopyIcon, PencilIcon, TagIcon, Trash2Icon } from "lucide-react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "./context-menu";

const meta: Meta<typeof ContextMenu> = {
  title: "Navigation/ContextMenu",
  component: ContextMenu,
};
export default meta;

type Story = StoryObj<typeof ContextMenu>;

const triggerClass =
  "flex h-40 w-72 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground";

export const Default: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className={triggerClass}>Right-click here</ContextMenuTrigger>
      <ContextMenuContent className="w-52">
        <ContextMenuItem>
          <PencilIcon /> Rename recording <ContextMenuShortcut>⌘R</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <CopyIcon /> Copy share link
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <TagIcon /> Add tag
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Pain point</ContextMenuItem>
            <ContextMenuItem>Delight</ContextMenuItem>
            <ContextMenuItem>Feature request</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <Trash2Icon /> Delete recording
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};

function CheckboxesAndRadios() {
  const [showNotes, setShowNotes] = useState(true);
  const [speed, setSpeed] = useState("1x");
  return (
    <ContextMenu>
      <ContextMenuTrigger className={triggerClass}>Right-click here</ContextMenuTrigger>
      <ContextMenuContent className="w-52">
        <ContextMenuCheckboxItem checked={showNotes} onCheckedChange={setShowNotes}>
          Show notes
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuLabel>Playback speed</ContextMenuLabel>
          <ContextMenuRadioGroup value={speed} onValueChange={setSpeed}>
            <ContextMenuRadioItem value="1x">1x</ContextMenuRadioItem>
            <ContextMenuRadioItem value="1.5x">1.5x</ContextMenuRadioItem>
            <ContextMenuRadioItem value="2x">2x</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}

export const CheckboxAndRadio: Story = { render: () => <CheckboxesAndRadios /> };
