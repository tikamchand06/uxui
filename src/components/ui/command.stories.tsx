import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { FileTextIcon, FolderIcon, PlusIcon, SettingsIcon, UsersIcon, VideoIcon } from "lucide-react";
import { Button } from "./button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "./command";

const meta: Meta<typeof Command> = {
  title: "Navigation/Command",
  component: Command,
};
export default meta;

type Story = StoryObj<typeof Command>;

const Items = () => (
  <>
    <CommandInput placeholder="Search studies, recordings, people..." aria-label="Search" />
    <CommandList>
      <CommandEmpty>No results found.</CommandEmpty>
      <CommandGroup heading="Studies">
        <CommandItem>
          <FileTextIcon /> Checkout flow test
        </CommandItem>
        <CommandItem>
          <FileTextIcon /> Onboarding survey
        </CommandItem>
        <CommandItem>
          <VideoIcon /> Recordings for P-014
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Actions">
        <CommandItem>
          <PlusIcon /> New study <CommandShortcut>⌘N</CommandShortcut>
        </CommandItem>
        <CommandItem>
          <FolderIcon /> New project
        </CommandItem>
        <CommandItem>
          <UsersIcon /> Invite teammate
        </CommandItem>
        <CommandItem>
          <SettingsIcon /> Workspace settings <CommandShortcut>⌘,</CommandShortcut>
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </>
);

export const Default: Story = {
  render: () => (
    <Command className="w-96 rounded-lg border">
      <Items />
    </Command>
  ),
};

function DialogExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open command palette
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Search workspace">
        <Command>
          <Items />
        </Command>
      </CommandDialog>
    </>
  );
}

export const AsDialog: Story = { render: () => <DialogExample /> };
