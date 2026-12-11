import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card, CardContent } from "./card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./carousel";

const meta: Meta<typeof Carousel> = {
  title: "Data Display/Carousel",
  component: Carousel,
};
export default meta;

type Story = StoryObj<typeof Carousel>;

const insights = [
  { metric: "87%", label: "Task success rate" },
  { metric: "2m 14s", label: "Avg. time on task" },
  { metric: "4.2 / 5", label: "Ease of use score" },
  { metric: "24", label: "Participants completed" },
  { metric: "3", label: "Critical usability issues" },
];

export const Default: Story = {
  render: () => (
    <div className="px-12">
      <Carousel className="w-64" aria-label="Study insights">
        <CarouselContent>
          {insights.map((i) => (
            <CarouselItem key={i.label}>
              <Card>
                <CardContent className="flex aspect-square flex-col items-center justify-center gap-1">
                  <span className="text-3xl font-semibold">{i.metric}</span>
                  <span className="text-sm text-muted-foreground">{i.label}</span>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
};

export const MultipleSlides: Story = {
  render: () => (
    <div className="px-12">
      <Carousel className="w-[28rem]" opts={{ align: "start" }} aria-label="Study insights">
        <CarouselContent>
          {insights.map((i) => (
            <CarouselItem key={i.label} className="basis-1/3">
              <Card>
                <CardContent className="flex flex-col items-center justify-center gap-1 py-4 text-center">
                  <span className="text-xl font-semibold">{i.metric}</span>
                  <span className="text-xs text-muted-foreground">{i.label}</span>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="py-12">
      <Carousel orientation="vertical" className="w-64" opts={{ align: "start" }} aria-label="Study insights">
        <CarouselContent className="h-48">
          {insights.map((i) => (
            <CarouselItem key={i.label} className="basis-1/2">
              <Card>
                <CardContent className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">{i.label}</span>
                  <span className="font-semibold">{i.metric}</span>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
};
