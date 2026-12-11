import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./pagination";

const meta: Meta<typeof Pagination> = {
  title: "Navigation/Pagination",
  component: Pagination,
};
export default meta;

type Story = StoryObj<typeof Pagination>;

const Example = ({ pages, active }: { pages: (number | "…")[]; active: number }) => (
  <Pagination>
    <PaginationContent>
      <PaginationItem>
        <PaginationPrevious href="#" />
      </PaginationItem>
      {pages.map((p, i) => (
        <PaginationItem key={i}>
          {p === "…" ? (
            <PaginationEllipsis />
          ) : (
            <PaginationLink href="#" isActive={p === active}>
              {p}
            </PaginationLink>
          )}
        </PaginationItem>
      ))}
      <PaginationItem>
        <PaginationNext href="#" />
      </PaginationItem>
    </PaginationContent>
  </Pagination>
);

export const Default: Story = { render: () => <Example pages={[1, 2, 3]} active={1} /> };
export const WithEllipsis: Story = { render: () => <Example pages={[1, "…", 4, 5, 6, "…", 12]} active={5} /> };
export const LastPage: Story = { render: () => <Example pages={[1, "…", 10, 11, 12]} active={12} /> };
