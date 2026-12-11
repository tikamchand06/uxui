import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileCodeIcon } from "lucide-react";
import { useHighlightedCode } from "../../hooks/use-highlighted-code";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "./code-block";

const meta: Meta<typeof CodeBlock> = {
  title: "Chat/CodeBlock",
  component: CodeBlock,
};
export default meta;

type Story = StoryObj<typeof CodeBlock>;

const tsx = `export function TaskSuccess({ rate }: { rate: number }) {
  return (
    <p className="text-sm">
      Task success: <strong>{Math.round(rate * 100)}%</strong>
    </p>
  );
}
`;

const json = `{
  "study": "Checkout flow",
  "participants": 8,
  "tasks": [
    { "name": "Apply promo code", "success": 0.375 },
    { "name": "Change shipping address", "success": 0.875 }
  ]
}
`;

function HighlightedCode({ code, language, lineNumbers }: { code: string; language: string; lineNumbers?: boolean }) {
  const lines = useHighlightedCode(code, language);
  return (
    <CodeBlockContent lineNumbers={lineNumbers}>
      {lines.map((line, i) => (
        <CodeBlockLine key={i}>{line}</CodeBlockLine>
      ))}
    </CodeBlockContent>
  );
}

export const Default: Story = {
  render: () => (
    <CodeBlock className="w-[32rem]">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <FileCodeIcon />
          task-success.tsx
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={tsx} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <HighlightedCode code={tsx} language="tsx" />
    </CodeBlock>
  ),
};

export const Json: Story = {
  render: () => (
    <CodeBlock className="w-[32rem]" size="sm">
      <CodeBlockActions>
        <CodeBlockCopyButton value={json} />
      </CodeBlockActions>
      <HighlightedCode code={json} language="json" lineNumbers />
      <CodeBlockFooter>study-results.json</CodeBlockFooter>
    </CodeBlock>
  ),
};

export const Diff: Story = {
  render: () => (
    <CodeBlock className="w-[32rem]">
      <CodeBlockContent lineNumbers>
        <CodeBlockLine>{`<PromoCodeField`}</CodeBlockLine>
        <CodeBlockLine variant="removed">{`  collapsed`}</CodeBlockLine>
        <CodeBlockLine variant="added">{`  collapsed={false}`}</CodeBlockLine>
        <CodeBlockLine variant="highlighted">{`  label="Promo code"`}</CodeBlockLine>
        <CodeBlockLine>{`/>`}</CodeBlockLine>
      </CodeBlockContent>
    </CodeBlock>
  ),
};
