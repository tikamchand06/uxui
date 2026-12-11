import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./card";
import { Input } from "./input";
import { Label } from "./label";

const meta: Meta<typeof Card> = {
  title: "Data Display/Card",
  component: Card,
};
export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Create study</CardTitle>
        <CardDescription>Set up a new usability study.</CardDescription>
        <CardAction>
          <Button variant="link">Templates</Button>
        </CardAction>
      </CardHeader>
      <CardContent className="grid gap-2">
        <Label htmlFor="study-name">Name</Label>
        <Input id="study-name" placeholder="Checkout flow test" />
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Create</Button>
      </CardFooter>
    </Card>
  ),
};
