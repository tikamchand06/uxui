import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./badge";
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "./table";

const meta: Meta<typeof Table> = {
  title: "Data Display/Table",
  component: Table,
};
export default meta;

type Story = StoryObj<typeof Table>;

const studies = [
  { name: "Checkout flow usability test", status: "Live", participants: 18, date: "Dec 2, 2026" },
  { name: "Navigation tree test", status: "Completed", participants: 40, date: "Nov 21, 2026" },
  { name: "Pricing page survey", status: "Draft", participants: 0, date: "Nov 18, 2026" },
  { name: "Onboarding card sort", status: "Paused", participants: 12, date: "Nov 9, 2026" },
];

const statusVariant = {
  Live: "default",
  Completed: "secondary",
  Draft: "outline",
  Paused: "destructive",
} as const;

export const Default: Story = {
  render: () => (
    <Table className="w-[40rem]">
      <TableCaption>Studies in the Mobile App project.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Study</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Participants</TableHead>
          <TableHead className="text-right">Created</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {studies.map((s) => (
          <TableRow key={s.name}>
            <TableCell className="font-medium">{s.name}</TableCell>
            <TableCell>
              <Badge variant={statusVariant[s.status as keyof typeof statusVariant]}>{s.status}</Badge>
            </TableCell>
            <TableCell className="text-right">{s.participants}</TableCell>
            <TableCell className="text-right">{s.date}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell className="text-right">{studies.reduce((n, s) => n + s.participants, 0)}</TableCell>
          <TableCell />
        </TableRow>
      </TableFooter>
    </Table>
  ),
};

export const Simple: Story = {
  render: () => (
    <Table className="w-96">
      <TableHeader>
        <TableRow>
          <TableHead>Task</TableHead>
          <TableHead className="text-right">Success rate</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Find a product</TableCell>
          <TableCell className="text-right">92%</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Apply a coupon</TableCell>
          <TableCell className="text-right">64%</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Complete checkout</TableCell>
          <TableCell className="text-right">78%</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};
