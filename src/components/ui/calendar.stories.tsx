import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { Calendar } from "./calendar";

const meta: Meta<typeof Calendar> = {
  title: "Data Entry/Calendar",
  component: Calendar,
  // react-day-picker labels day "1" as "Tuesday, December 1st", which this experimental axe rule flags
  parameters: { a11y: { config: { rules: [{ id: "label-content-name-mismatch", enabled: false }] } } },
};
export default meta;

type Story = StoryObj<typeof Calendar>;

export const Default: Story = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>(new Date(2026, 11, 14));
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        defaultMonth={new Date(2026, 11)}
        className="rounded-md border"
      />
    );
  },
};

export const StudyWindow: Story = {
  render: () => {
    const [range, setRange] = useState<DateRange | undefined>({
      from: new Date(2026, 11, 7),
      to: new Date(2026, 11, 18),
    });
    return (
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        numberOfMonths={2}
        defaultMonth={new Date(2026, 11)}
        className="rounded-md border"
      />
    );
  },
};

export const MonthDropdown: Story = {
  render: () => (
    <Calendar
      mode="single"
      captionLayout="dropdown"
      defaultMonth={new Date(2026, 11)}
      disabled={{ dayOfWeek: [0, 6] }}
      className="rounded-md border"
    />
  ),
};
