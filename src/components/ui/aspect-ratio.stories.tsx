import type { Meta, StoryObj } from "@storybook/react-vite";
import { AspectRatio } from "./aspect-ratio";

const meta: Meta<typeof AspectRatio> = {
  title: "Data Display/AspectRatio",
  component: AspectRatio,
  args: { ratio: 16 / 9 },
};
export default meta;

type Story = StoryObj<typeof AspectRatio>;

export const Default: Story = {
  render: (args) => (
    <div className="w-96">
      <AspectRatio {...args} className="flex items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground">
        Session recording · Participant 12
      </AspectRatio>
    </div>
  ),
};

export const Square: Story = {
  args: { ratio: 1 },
  render: (args) => (
    <div className="w-48">
      <AspectRatio {...args} className="overflow-hidden rounded-lg bg-muted">
        <img src="https://github.com/shadcn.png" alt="Participant profile" className="size-full object-cover" />
      </AspectRatio>
    </div>
  ),
};

export const Portrait: Story = {
  args: { ratio: 9 / 16 },
  render: (args) => (
    <div className="w-40">
      <AspectRatio {...args} className="flex items-center justify-center rounded-lg border bg-muted text-center text-sm text-muted-foreground">
        Mobile prototype preview
      </AspectRatio>
    </div>
  ),
};
