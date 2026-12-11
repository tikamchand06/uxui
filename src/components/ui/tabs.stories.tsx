import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

const meta: Meta<typeof Tabs> = {
  title: "Navigation/Tabs",
  component: Tabs,
};
export default meta;

type Story = StoryObj<typeof Tabs>;

const panels = [
  { value: "overview", label: "Overview", body: "Summary of study results." },
  { value: "recordings", label: "Recordings", body: "Session recordings from participants." },
  { value: "insights", label: "Insights", body: "Tagged highlights and themes." },
];

const Example = ({ variant }: { variant?: "default" | "line" }) => (
  <Tabs defaultValue="overview" className="w-96">
    <TabsList variant={variant}>
      {panels.map((p) => (
        <TabsTrigger key={p.value} value={p.value}>
          {p.label}
        </TabsTrigger>
      ))}
    </TabsList>
    {panels.map((p) => (
      <TabsContent key={p.value} value={p.value} className="text-sm text-muted-foreground">
        {p.body}
      </TabsContent>
    ))}
  </Tabs>
);

export const Default: Story = { render: () => <Example /> };
export const Line: Story = { render: () => <Example variant="line" /> };
