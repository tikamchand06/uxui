import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlertCircleIcon, CheckIcon, FileSearchIcon, LoaderCircleIcon, SearchIcon } from "lucide-react";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "./trace";

const meta: Meta<typeof Trace> = {
  title: "Chat/Trace",
  component: Trace,
};
export default meta;

type Story = StoryObj<typeof Trace>;

export const Default: Story = {
  render: () => (
    <Trace className="w-[32rem]">
      <TraceLine>
        <TraceIcon>
          <CheckIcon />
        </TraceIcon>
        <TraceTitle>Loaded 8 session transcripts</TraceTitle>
        <TraceDescription>1.2s</TraceDescription>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <LoaderCircleIcon className="animate-spin" />
        </TraceIcon>
        <TraceTitle>Clustering pain points</TraceTitle>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <FileSearchIcon />
        </TraceIcon>
        <TraceTitle>Draft summary report</TraceTitle>
      </TraceLine>
    </Trace>
  ),
};

export const Collapsible: Story = {
  render: () => (
    <Trace className="w-[32rem]">
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <SearchIcon />
            </TraceIcon>
            <TraceTitle>Searched recordings for "promo code"</TraceTitle>
            <TraceDescription>14 matches</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          Matches found in sessions 2, 3, 5 and 7, mostly during the payment step.
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine status="error">
            <TraceIcon>
              <AlertCircleIcon />
            </TraceIcon>
            <TraceTitle>Could not read survey-export.csv</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>The file exceeds the 50 MB limit.</TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  ),
};
