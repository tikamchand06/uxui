import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  BarChart3Icon,
  FlaskConicalIcon,
  FolderIcon,
  HomeIcon,
  PlusIcon,
  SettingsIcon,
  UsersIcon,
  VideoIcon,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "./sidebar";

const meta: Meta<typeof Sidebar> = {
  title: "Navigation/Sidebar",
  component: Sidebar,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof Sidebar>;

const workspace = [
  { label: "Home", icon: HomeIcon, active: true },
  { label: "Studies", icon: FlaskConicalIcon, badge: "12" },
  { label: "Recordings", icon: VideoIcon, badge: "48" },
  { label: "Participants", icon: UsersIcon },
  { label: "Insights", icon: BarChart3Icon },
];
const projects = ["Mobile banking app", "Checkout redesign", "Help center IA"];

const AppShell = ({ collapsible }: { collapsible?: "offcanvas" | "icon" }) => (
  <SidebarProvider>
    <Sidebar collapsible={collapsible}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <div className="flex size-8 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                <FlaskConicalIcon />
              </div>
              <div className="grid text-left text-sm leading-tight">
                <span className="font-medium">UXArmy</span>
                <span className="text-xs text-muted-foreground">Research team</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {workspace.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton isActive={item.active} tooltip={item.label}>
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                  {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          <SidebarGroupAction title="New project" aria-label="New project">
            <PlusIcon />
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              {projects.map((p) => (
                <SidebarMenuItem key={p}>
                  <SidebarMenuButton tooltip={p}>
                    <FolderIcon />
                    <span>{p}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Settings">
              <SettingsIcon />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
    <SidebarInset>
      <header className="flex h-14 items-center gap-2 border-b px-4">
        <SidebarTrigger />
        <h1 className="text-sm font-medium">Home</h1>
      </header>
      <div className="grid gap-4 p-4 md:grid-cols-3">
        {["Active studies", "Recordings this week", "Participants recruited"].map((t) => (
          <div key={t} className="h-28 rounded-xl bg-muted/50 p-4 text-sm text-muted-foreground">
            {t}
          </div>
        ))}
      </div>
    </SidebarInset>
  </SidebarProvider>
);

export const Default: Story = { render: () => <AppShell /> };
export const IconCollapsible: Story = { render: () => <AppShell collapsible="icon" /> };
