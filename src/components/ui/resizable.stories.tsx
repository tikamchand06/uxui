import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "./resizable";

const meta: Meta<typeof ResizablePanelGroup> = {
  title: "Layout/Resizable",
  component: ResizablePanelGroup,
};
export default meta;

type Story = StoryObj<typeof ResizablePanelGroup>;

const Pane = ({ children }: { children: ReactNode }) => (
  <div className="flex h-full items-center justify-center p-4 text-sm">{children}</div>
);

export const Default: Story = {
  render: () => (
    <ResizablePanelGroup className="min-h-64 max-w-xl rounded-lg border">
      <ResizablePanel defaultSize="30%">
        <Pane>Recordings</Pane>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize recordings panel" />
      <ResizablePanel defaultSize="70%">
        <Pane>Video player</Pane>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
};

export const Vertical: Story = {
  render: () => (
    <ResizablePanelGroup orientation="vertical" className="min-h-80 max-w-md rounded-lg border">
      <ResizablePanel defaultSize="60%">
        <Pane>Video player</Pane>
      </ResizablePanel>
      <ResizableHandle aria-label="Resize transcript panel" />
      <ResizablePanel defaultSize="40%">
        <Pane>Transcript</Pane>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
};

export const Nested: Story = {
  render: () => (
    <ResizablePanelGroup className="min-h-80 max-w-2xl rounded-lg border">
      <ResizablePanel defaultSize="25%">
        <Pane>Participants</Pane>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize participants panel" />
      <ResizablePanel defaultSize="75%">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize="65%">
            <Pane>Recording</Pane>
          </ResizablePanel>
          <ResizableHandle withHandle aria-label="Resize notes panel" />
          <ResizablePanel defaultSize="35%">
            <Pane>Notes</Pane>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
};
