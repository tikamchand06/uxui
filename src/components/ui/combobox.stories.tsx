import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "./combobox";
import { Label } from "./label";

const meta: Meta<typeof Combobox> = {
  title: "Data Entry/Combobox",
  component: Combobox,
};
export default meta;

type Story = StoryObj<typeof Combobox>;

const countries = ["Australia", "Germany", "India", "Japan", "Singapore", "United Kingdom", "United States"];

const tags = ["Navigation", "Checkout", "Onboarding", "Pricing", "Search", "Accessibility"];

export const Default: Story = {
  render: () => (
    <div className="grid w-72 gap-2">
      <Label htmlFor="participant-country">Participant country</Label>
      <Combobox items={countries}>
        <ComboboxInput id="participant-country" placeholder="Search countries" />
        <ComboboxContent>
          <ComboboxEmpty>No countries found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  ),
};

export const WithClear: Story = {
  render: () => (
    <Combobox items={countries} defaultValue="Singapore">
      <ComboboxInput aria-label="Participant country" showClear className="w-72" />
      <ComboboxContent>
        <ComboboxEmpty>No countries found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Combobox items={countries}>
      <ComboboxInput aria-label="Participant country" placeholder="Search countries" disabled className="w-72" />
    </Combobox>
  ),
};

function MultipleTags() {
  const anchor = useComboboxAnchor();
  return (
    <Combobox multiple autoHighlight items={tags} defaultValue={["Checkout", "Pricing"]}>
      <ComboboxChips ref={anchor} className="w-80">
        <ComboboxValue>
          {(values: string[]) => (
            <>
              {values.map((value) => (
                <ComboboxChip key={value}>{value}</ComboboxChip>
              ))}
              <ComboboxChipsInput aria-label="Recording tags" placeholder="Add tag" />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>No tags found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

export const Multiple: Story = {
  render: () => <MultipleTags />,
};
