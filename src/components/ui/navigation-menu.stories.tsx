import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "./navigation-menu";

const meta: Meta<typeof NavigationMenu> = {
  title: "Navigation/NavigationMenu",
  component: NavigationMenu,
};
export default meta;

type Story = StoryObj<typeof NavigationMenu>;

const methods = [
  { title: "Usability testing", body: "Watch participants complete tasks on your prototype." },
  { title: "Card sorting", body: "Learn how people group your content." },
  { title: "Tree testing", body: "Validate your navigation structure." },
  { title: "Surveys", body: "Collect quantitative feedback at scale." },
];

export const Default: Story = {
  render: () => (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Research methods</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[28rem] grid-cols-2 gap-1">
              {methods.map((m) => (
                <li key={m.title}>
                  <NavigationMenuLink href="#" className="flex-col items-start">
                    <span className="font-medium">{m.title}</span>
                    <span className="text-muted-foreground">{m.body}</span>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-56 gap-1">
              <li>
                <NavigationMenuLink href="#">Help center</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#">Study templates</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#">Webinars</NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
};
