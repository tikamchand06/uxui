import type * as React from "react";
import { ChevronRightIcon, ChevronsUpDownIcon, DatabaseIcon, type LucideIcon, PanelLeftIcon, PlusIcon } from "lucide-react";
import { UXArmyLogo, UXArmyMark } from "@/components/brand/uxarmy-logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

export interface AppSidebarItem {
  label: string;
  icon: LucideIcon;
  href?: string;
  // Router link to render instead of <a>, e.g. <Link to="/studies" />
  render?: React.ReactElement;
  active?: boolean;
  hasSubmenu?: boolean;
  highlight?: boolean;
  onClick?: () => void;
}

export interface AppSidebarCredits {
  left: number;
  total: number;
  description?: React.ReactNode;
  resetsOn?: string;
  footer?: React.ReactNode;
  onClick?: () => void;
}

export interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  items: AppSidebarItem[];
  extraItems?: AppSidebarItem[];
  createLabel?: string;
  onCreate?: () => void;
  credits?: AppSidebarCredits;
  workspace: { name: string; plan: string; logo?: React.ReactNode; onClick?: () => void };
  user: { name: string; avatarUrl?: string; onClick?: () => void };
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function CreditsRing({ left, total, className }: { left: number; total: number; className?: string }) {
  const r = 9;
  const circumference = 2 * Math.PI * r;
  const ratio = total > 0 ? Math.min(Math.max(left / total, 0), 1) : 0;
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("size-5 -rotate-90", className)}>
      <circle cx="12" cy="12" r={r} fill="none" strokeWidth="3" className="stroke-muted" />
      <circle
        cx="12"
        cy="12"
        r={r}
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - ratio)}
        className={cn("transition-[stroke-dashoffset]", ratio <= 0.1 ? "stroke-destructive" : "stroke-primary")}
      />
    </svg>
  );
}

function NavItem({ item }: { item: AppSidebarItem }) {
  const { label, icon: Icon, href, render, active, hasSubmenu, highlight, onClick } = item;
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={active}
        tooltip={label}
        onClick={onClick}
        render={render ?? (href ? <a href={href} /> : undefined)}
        className={cn(
          "h-9 font-medium text-sidebar-foreground/85 data-active:bg-primary/10 data-active:text-primary data-active:hover:bg-primary/15",
          highlight && "[&>svg]:text-primary",
        )}
      >
        <Icon />
        <span>{label}</span>
        {hasSubmenu && <ChevronRightIcon className="ml-auto text-muted-foreground" />}
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

function BrandRow() {
  const { toggleSidebar } = useSidebar();
  return (
    <div className="flex h-10 items-center justify-between pl-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:pl-0">
      <UXArmyLogo className="h-[22px] group-data-[collapsible=icon]:hidden" />
      <button
        type="button"
        onClick={toggleSidebar}
        aria-label="Expand sidebar"
        className="group/mark hidden size-8 place-items-center rounded-md outline-hidden hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring group-data-[collapsible=icon]:grid"
      >
        <UXArmyMark className="col-start-1 row-start-1 transition-opacity group-hover/mark:opacity-0 group-focus-visible/mark:opacity-0" />
        <PanelLeftIcon className="col-start-1 row-start-1 size-4 opacity-0 transition-opacity group-hover/mark:opacity-100 group-focus-visible/mark:opacity-100" />
      </button>
      <SidebarTrigger className="text-muted-foreground group-data-[collapsible=icon]:hidden" />
    </div>
  );
}

function CreditsCard({ credits }: { credits: AppSidebarCredits }) {
  const { left, total, description, resetsOn, footer, onClick } = credits;
  return (
    <>
      <div className="grid gap-1 rounded-xl border bg-background/60 p-3 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
        <button type="button" onClick={onClick} className="flex w-fit items-center gap-2 font-medium hover:text-foreground">
          <DatabaseIcon className="size-4" /> Credits <ChevronRightIcon className="size-3" />
        </button>
        <div className="mt-1 flex items-center gap-2">
          <CreditsRing left={left} total={total} />
          <span className="text-xl font-semibold text-foreground tabular-nums">{left}</span>
          <span className="text-sm">credits left</span>
        </div>
        {description && <p className="text-sidebar-foreground/85">{description}</p>}
        {resetsOn && <p>Resets {resetsOn}</p>}
        {footer}
      </div>
      <button
        type="button"
        onClick={onClick}
        aria-label={`${left} credits left`}
        className="mx-auto hidden flex-col items-center gap-0.5 rounded-lg border bg-background/60 px-1.5 py-1.5 text-xs font-semibold tabular-nums hover:bg-sidebar-accent group-data-[collapsible=icon]:flex"
      >
        <CreditsRing left={left} total={total} className="size-6" />
        {left}
      </button>
    </>
  );
}

function AppSidebar({
  items,
  extraItems,
  createLabel = "Create study",
  onCreate,
  credits,
  workspace,
  user,
  variant = "inset",
  collapsible = "icon",
  ...props
}: AppSidebarProps) {
  return (
    <Sidebar variant={variant} collapsible={collapsible} {...props}>
      <SidebarHeader className="gap-3">
        <BrandRow />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={createLabel}
              onClick={onCreate}
              className="h-9 bg-primary font-medium text-primary-foreground shadow-(--btn-shadow) transition-[box-shadow,filter] hover:bg-primary hover:text-primary-foreground hover:shadow-(--btn-shadow-hover) active:bg-primary active:text-primary-foreground active:shadow-(--btn-shadow-press) active:brightness-95"
            >
              <PlusIcon />
              <span>{createLabel}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {items.map((item) => (
              <NavItem key={item.label} item={item} />
            ))}
          </SidebarMenu>
        </SidebarGroup>
        {extraItems && extraItems.length > 0 && (
          <>
            <SidebarSeparator />
            <SidebarGroup>
              <SidebarMenu>
                {extraItems.map((item) => (
                  <NavItem key={item.label} item={item} />
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </>
        )}
      </SidebarContent>

      <SidebarFooter>
        {credits && <CreditsCard credits={credits} />}
        <SidebarMenu>
          <SidebarMenuItem className="flex items-center gap-1 group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:gap-2">
            <SidebarMenuButton size="lg" tooltip={workspace.name} onClick={workspace.onClick} className="min-w-0 flex-1">
              <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-foreground font-semibold text-background">
                {workspace.logo ?? initials(workspace.name).slice(0, 1)}
              </span>
              <span className="grid flex-1 text-left leading-tight">
                <span className="truncate font-semibold">{workspace.name}</span>
                <span className="truncate text-xs text-muted-foreground">{workspace.plan}</span>
              </span>
              <ChevronsUpDownIcon className="ml-auto text-muted-foreground" />
            </SidebarMenuButton>
            <button
              type="button"
              onClick={user.onClick}
              className="shrink-0 rounded-full outline-hidden focus-visible:ring-2 focus-visible:ring-sidebar-ring"
            >
              <span className="sr-only">Account: {user.name}</span>
              <Avatar>
                {user.avatarUrl && <AvatarImage src={user.avatarUrl} alt="" />}
                <AvatarFallback aria-hidden>{initials(user.name)}</AvatarFallback>
              </Avatar>
            </button>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

export { AppSidebar };
