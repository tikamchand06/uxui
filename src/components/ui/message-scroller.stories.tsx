import type { Meta, StoryObj } from "@storybook/react-vite";
import { BotIcon, FileTextIcon } from "lucide-react";
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "./attachment";
import { Bubble, BubbleContent } from "./bubble";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "./code-block";
import { Marker, MarkerContent } from "./marker";
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageHeader } from "./message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "./message-scroller";
import { Trace, TraceDescription, TraceLine, TraceTitle } from "./trace";

const meta: Meta<typeof MessageScroller> = {
  title: "Chat/MessageScroller",
  component: MessageScroller,
};
export default meta;

type Story = StoryObj<typeof MessageScroller>;

const findings = `{
  "promoCode": { "success": "3/8", "severity": "high" },
  "shippingAddress": { "success": "7/8", "severity": "low" },
  "guestCheckout": { "success": "5/8", "severity": "medium" }
}`;

function AssistantAvatar() {
  return (
    <MessageAvatar className="size-8">
      <BotIcon className="size-4" aria-hidden />
    </MessageAvatar>
  );
}

export const Default: Story = {
  render: () => (
    <MessageScrollerProvider>
      <MessageScroller className="h-80 w-[32rem] rounded-xl border">
        <MessageScrollerViewport aria-label="Messages" className="p-4">
          <MessageScrollerContent className="gap-4">
            {Array.from({ length: 12 }, (_, i) => (
              <MessageScrollerItem key={i} messageId={`m${i}`}>
                <Message align={i % 2 ? "end" : "start"}>
                  <MessageContent>
                    <Bubble variant={i % 2 ? "default" : "muted"} align={i % 2 ? "end" : "start"}>
                      <BubbleContent>{i % 2 ? `Question ${i}` : `Answer ${i}`}</BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  ),
};

export const Conversation: Story = {
  render: () => (
    <MessageScrollerProvider>
      <MessageScroller className="h-[36rem] w-[36rem] rounded-xl border">
        <MessageScrollerViewport aria-label="Conversation with research assistant" className="p-4">
          <MessageScrollerContent>
            <MessageScrollerItem>
              <Marker variant="separator">
                <MarkerContent>Today</MarkerContent>
              </Marker>
            </MessageScrollerItem>
            <MessageScrollerItem messageId="u1" scrollAnchor>
              <Message align="end">
                <MessageContent>
                  <Attachment>
                    <AttachmentMedia>
                      <FileTextIcon />
                    </AttachmentMedia>
                    <AttachmentContent>
                      <AttachmentTitle>checkout-study-transcripts.pdf</AttachmentTitle>
                      <AttachmentDescription>PDF · 8 sessions</AttachmentDescription>
                    </AttachmentContent>
                  </Attachment>
                  <Bubble align="end">
                    <BubbleContent>
                      Here are the transcripts from last week's checkout usability test. Can you summarize the key
                      findings?
                    </BubbleContent>
                  </Bubble>
                  <MessageFooter>9:14 AM</MessageFooter>
                </MessageContent>
              </Message>
            </MessageScrollerItem>
            <MessageScrollerItem messageId="a1">
              <Message>
                <AssistantAvatar />
                <MessageContent>
                  <MessageHeader>Research assistant</MessageHeader>
                  <Trace>
                    <TraceLine>
                      <TraceTitle>Read 8 transcripts</TraceTitle>
                      <TraceDescription>2.1s</TraceDescription>
                    </TraceLine>
                  </Trace>
                  <Bubble variant="ghost">
                    <BubbleContent>
                      Three issues stood out. Applying a promo code was the hardest task: only 3 of 8 participants
                      succeeded because the field is collapsed by default. Guest checkout was missed by 3 participants,
                      who created accounts they did not want. Editing the shipping address went smoothly.
                    </BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageScrollerItem>
            <MessageScrollerItem messageId="u2" scrollAnchor>
              <Message align="end">
                <MessageContent>
                  <Bubble align="end">
                    <BubbleContent>Can you give me that as JSON for the report?</BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageScrollerItem>
            <MessageScrollerItem messageId="a2">
              <Message>
                <AssistantAvatar />
                <MessageContent>
                  <CodeBlock>
                    <CodeBlockHeader>
                      <CodeBlockTitle>findings.json</CodeBlockTitle>
                      <CodeBlockActions>
                        <CodeBlockCopyButton value={findings} />
                      </CodeBlockActions>
                    </CodeBlockHeader>
                    <CodeBlockContent>
                      {findings.split("\n").map((line, i) => (
                        <CodeBlockLine key={i}>{line}</CodeBlockLine>
                      ))}
                    </CodeBlockContent>
                  </CodeBlock>
                  <Bubble variant="ghost">
                    <BubbleContent>
                      I would prioritize the promo code field: expanding it by default should fix most failures.
                    </BubbleContent>
                  </Bubble>
                  <MessageFooter>9:15 AM</MessageFooter>
                </MessageContent>
              </Message>
            </MessageScrollerItem>
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  ),
};
