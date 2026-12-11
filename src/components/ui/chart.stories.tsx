import type { Meta, StoryObj } from "@storybook/react-vite";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { type ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "./chart";

const meta: Meta<typeof ChartContainer> = {
  title: "Data Display/Chart",
  component: ChartContainer,
};
export default meta;

type Story = StoryObj<typeof ChartContainer>;

const taskData = [
  { task: "Sign up", success: 22, failed: 2 },
  { task: "Search", success: 19, failed: 5 },
  { task: "Add to cart", success: 21, failed: 3 },
  { task: "Checkout", success: 14, failed: 10 },
  { task: "Track order", success: 18, failed: 6 },
];

const taskConfig = {
  success: { label: "Succeeded", color: "var(--chart-1)" },
  failed: { label: "Failed", color: "var(--chart-2)" },
} satisfies ChartConfig;

const completionData = [
  { week: "Week 1", completed: 42, started: 60 },
  { week: "Week 2", completed: 58, started: 74 },
  { week: "Week 3", completed: 71, started: 85 },
  { week: "Week 4", completed: 66, started: 79 },
  { week: "Week 5", completed: 88, started: 97 },
  { week: "Week 6", completed: 94, started: 102 },
];

const completionConfig = {
  started: { label: "Started", color: "var(--chart-3)" },
  completed: { label: "Completed", color: "var(--chart-1)" },
} satisfies ChartConfig;

export const Bars: Story = {
  render: () => (
    <ChartContainer config={taskConfig} className="h-64 w-[32rem]">
      <BarChart accessibilityLayer data={taskData}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="task" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis hide />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="success" stackId="a" fill="var(--color-success)" />
        <Bar dataKey="failed" stackId="a" fill="var(--color-failed)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  ),
};

export const AreaTrend: Story = {
  render: () => (
    <ChartContainer config={completionConfig} className="h-64 w-[32rem]">
      <AreaChart accessibilityLayer data={completionData}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis hide />
        <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
        <Area dataKey="started" type="monotone" fill="var(--color-started)" fillOpacity={0.2} stroke="var(--color-started)" />
        <Area dataKey="completed" type="monotone" fill="var(--color-completed)" fillOpacity={0.4} stroke="var(--color-completed)" />
      </AreaChart>
    </ChartContainer>
  ),
};
