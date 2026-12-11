import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlertCircleIcon, FileTextIcon, FileVideoIcon, LoaderCircleIcon, XIcon } from "lucide-react";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "./attachment";

const meta: Meta<typeof Attachment> = {
  title: "Chat/Attachment",
  component: Attachment,
  argTypes: {
    state: { control: "select", options: ["idle", "uploading", "processing", "error", "done"] },
    size: { control: "select", options: ["default", "sm", "xs"] },
    orientation: { control: "select", options: ["horizontal", "vertical"] },
  },
};
export default meta;

type Story = StoryObj<typeof Attachment>;

export const Default: Story = {
  args: { state: "done", size: "default", orientation: "horizontal" },
  render: (args) => (
    <Attachment {...args} className="w-72">
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>usability-test-notes.pdf</AttachmentTitle>
        <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Remove attachment">
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  ),
};

export const States: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-3">
      <Attachment state="uploading">
        <AttachmentMedia>
          <LoaderCircleIcon className="animate-spin" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>session-04-recording.mp4</AttachmentTitle>
          <AttachmentDescription>Uploading · 42%</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="processing">
        <AttachmentMedia>
          <FileVideoIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>session-03-recording.mp4</AttachmentTitle>
          <AttachmentDescription>Transcribing</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="error">
        <AttachmentMedia>
          <AlertCircleIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>survey-export.csv</AttachmentTitle>
          <AttachmentDescription>File is larger than 50 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="idle">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Drop a file here</AttachmentTitle>
          <AttachmentDescription>PDF, CSV or video</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </div>
  ),
};

export const VerticalGroup: Story = {
  render: () => (
    <AttachmentGroup className="w-[32rem]">
      {["Checkout", "Onboarding", "Search", "Settings"].map((name, i) => (
        <Attachment key={name} orientation="vertical">
          <AttachmentMedia variant="image">
            <img src={`https://picsum.photos/seed/uxarmy-${i}/160`} alt={`${name} screen`} />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{name}.png</AttachmentTitle>
            <AttachmentDescription>Screenshot</AttachmentDescription>
          </AttachmentContent>
          <AttachmentTrigger aria-label={`Preview ${name}.png`} />
        </Attachment>
      ))}
    </AttachmentGroup>
  ),
};
