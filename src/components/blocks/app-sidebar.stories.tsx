import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileTextIcon, FolderIcon, GemIcon, HomeIcon, LayoutGridIcon, TagIcon, UsersIcon } from "lucide-react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar, type AppSidebarProps } from "./app-sidebar";

const meta: Meta<typeof AppSidebar> = {
  title: "Blocks/AppSidebar",
  component: AppSidebar,
  parameters: { layout: "fullscreen" },
};
export default meta;
type Story = StoryObj<typeof AppSidebar>;

const props: AppSidebarProps = {
  items: [
    { label: "Home", icon: HomeIcon, href: "#", active: true },
    { label: "Studies", icon: LayoutGridIcon, href: "#" },
    { label: "Projects", icon: FolderIcon, href: "#" },
    { label: "Participant Hub", icon: UsersIcon, href: "#" },
    { label: "Tagging & analysis", icon: TagIcon, href: "#" },
    { label: "Templates", icon: FileTextIcon, href: "#", hasSubmenu: true },
  ],
  extraItems: [{ label: "Explore plans", icon: GemIcon, href: "#", highlight: true }],
  credits: {
    left: 5,
    total: 5,
    description: "About 1 full usability test response or 500 survey responses",
    resetsOn: "Dec 23",
    footer: (
      <a href="#" className="flex items-center gap-1.5 hover:text-foreground">
        <UsersIcon className="size-3.5" /> Upgrade to use UXArmy panel
      </a>
    ),
  },
  workspace: { name: "Acme Research", plan: "Free plan" },
  user: { name: "Priya Raman" },
};

const Page = () => (
  <SidebarInset>
    <div className="mx-auto w-full max-w-4xl p-10">
      <h1 className="text-3xl font-semibold tracking-tight">What do you want to learn today, Priya?</h1>
      <p className="mt-2 text-muted-foreground">Press ⌘B to collapse the sidebar.</p>
    </div>
  </SidebarInset>
);

export const Default: Story = {
  render: (args) => (
    <SidebarProvider>
      <AppSidebar {...props} {...args} />
      <Page />
    </SidebarProvider>
  ),
};

export const Collapsed: Story = {
  render: (args) => (
    <SidebarProvider defaultOpen={false}>
      <AppSidebar {...props} {...args} />
      <Page />
    </SidebarProvider>
  ),
};

export const LowCredits: Story = {
  render: (args) => (
    <SidebarProvider>
      <AppSidebar {...props} credits={{ ...props.credits!, left: 0, total: 50, description: "Buy credits to keep recruiting" }} {...args} />
      <Page />
    </SidebarProvider>
  ),
};
