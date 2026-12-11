import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./select";

const meta: Meta<typeof Select> = {
  title: "Data Entry/Select",
  component: Select,
};
export default meta;

type Story = StoryObj<typeof Select>;

const studyTypes = [
  { label: "Usability test", value: "usability" },
  { label: "Survey", value: "survey" },
  { label: "Card sort", value: "card-sort" },
  { label: "Tree test", value: "tree-test" },
];

export const Default: Story = {
  render: () => (
    <Select items={studyTypes}>
      <SelectTrigger className="w-56" aria-label="Study type">
        <SelectValue placeholder="Select a study type" />
      </SelectTrigger>
      <SelectContent>
        {studyTypes.map((t) => (
          <SelectItem key={t.value} value={t.value}>
            {t.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
};

export const Grouped: Story = {
  render: () => (
    <Select items={studyTypes} defaultValue="survey">
      <SelectTrigger className="w-56" aria-label="Study type">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Moderated</SelectLabel>
          <SelectItem value="usability">Usability test</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Unmoderated</SelectLabel>
          <SelectItem value="survey">Survey</SelectItem>
          <SelectItem value="card-sort">Card sort</SelectItem>
          <SelectItem value="tree-test" disabled>
            Tree test
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
};
