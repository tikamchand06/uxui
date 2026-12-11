import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "./menubar";

const meta: Meta<typeof Menubar> = {
  title: "Navigation/Menubar",
  component: Menubar,
};
export default meta;

type Story = StoryObj<typeof Menubar>;

function Example() {
  const [showTranscript, setShowTranscript] = useState(true);
  const [layout, setLayout] = useState("grid");
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Study</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New study <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>Duplicate</MenubarItem>
          <MenubarSub>
            <MenubarSubTrigger>Export results</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>CSV</MenubarItem>
              <MenubarItem>PDF report</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem variant="destructive">Archive study</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={showTranscript} onCheckedChange={setShowTranscript}>
            Show transcript
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarLabel>Recordings layout</MenubarLabel>
            <MenubarRadioGroup value={layout} onValueChange={setLayout}>
              <MenubarRadioItem value="grid">Grid</MenubarRadioItem>
              <MenubarRadioItem value="list">List</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Participants</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Invite participants</MenubarItem>
          <MenubarItem>Screener responses</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}

export const Default: Story = { render: () => <Example /> };
