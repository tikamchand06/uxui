import * as React from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

export type ThemeMode = "light" | "dark" | "system";

// Every token in globals.css; keys map to CSS variables, e.g. primaryForeground → --primary-foreground, chart1 → --chart-1
export const themeTokenNames = [
  "radius",
  "fontSans",
  "background",
  "foreground",
  "card",
  "cardForeground",
  "popover",
  "popoverForeground",
  "primary",
  "primaryForeground",
  "secondary",
  "secondaryForeground",
  "muted",
  "mutedForeground",
  "accent",
  "accentForeground",
  "destructive",
  "border",
  "input",
  "ring",
  "overlay",
  "chart1",
  "chart2",
  "chart3",
  "chart4",
  "chart5",
  "sidebar",
  "sidebarForeground",
  "sidebarPrimary",
  "sidebarPrimaryForeground",
  "sidebarAccent",
  "sidebarAccentForeground",
  "sidebarBorder",
  "sidebarRing",
  "codeKeyword",
  "codeString",
  "codeFunction",
  "codeConstant",
  "codeComment",
] as const;

export type ThemeTokenName = (typeof themeTokenNames)[number];

export type ThemeToken = Partial<Record<ThemeTokenName, string>>;

export interface ThemeConfig {
  token?: ThemeToken;
  darkToken?: ThemeToken;
}

export interface ConfigProviderProps {
  children: React.ReactNode;
  mode?: ThemeMode;
  theme?: ThemeConfig;
  toaster?: boolean;
}

interface ConfigContextValue {
  depth: number;
  mode: ThemeMode;
  resolvedMode: "light" | "dark";
  setMode: (mode: ThemeMode) => void;
}

const ConfigContext = React.createContext<ConfigContextValue | null>(null);

export function useConfig() {
  const ctx = React.useContext(ConfigContext);
  if (!ctx) throw new Error("useConfig must be used inside <ConfigProvider>");
  return ctx;
}

export const toCssVar = (key: string) => `--${key.replace(/[A-Z]|\d+/g, (m) => `-${m.toLowerCase()}`)}`;

// Token layers from every mounted provider; deeper providers win regardless of effect order
const layers = new Map<symbol, { depth: number; tokens: ThemeToken }>();
let appliedVars: string[] = [];

function applyLayers() {
  const merged: Record<string, string> = {};
  [...layers.values()]
    .sort((a, b) => a.depth - b.depth)
    .forEach(({ tokens }) => {
      for (const [key, value] of Object.entries(tokens)) if (value) merged[toCssVar(key)] = value;
    });
  const root = document.documentElement;
  for (const name of appliedVars) if (!(name in merged)) root.style.removeProperty(name);
  for (const [name, value] of Object.entries(merged)) root.style.setProperty(name, value);
  appliedVars = Object.keys(merged);
}

function useSystemDark() {
  const [dark, setDark] = React.useState(false);
  React.useEffect(() => {
    // Missing in jsdom, so apps' unit tests don't crash
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setDark(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setDark(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return dark;
}

export function ConfigProvider({ children, mode: modeProp, theme, toaster }: ConfigProviderProps) {
  const parent = React.useContext(ConfigContext);
  // A nested provider without its own mode follows its parent and leaves the <html> class to it
  const inherits = parent !== null && modeProp === undefined;

  const [ownMode, setOwnMode] = React.useState<ThemeMode>(modeProp ?? "light");
  React.useEffect(() => {
    if (modeProp) setOwnMode(modeProp);
  }, [modeProp]);

  const systemDark = useSystemDark();
  const ownResolved = ownMode === "system" ? (systemDark ? "dark" : "light") : ownMode;
  const mode = inherits ? parent.mode : ownMode;
  const resolvedMode = inherits ? parent.resolvedMode : ownResolved;
  const setMode = inherits ? parent.setMode : setOwnMode;

  // Applied to <html> rather than a wrapper div so portaled overlays (Dialog, Popover) inherit the theme
  React.useEffect(() => {
    if (!inherits) document.documentElement.classList.toggle("dark", resolvedMode === "dark");
  }, [inherits, resolvedMode]);

  // In dark mode, darkToken overrides token; inline styles on <html> beat both the light and .dark defaults
  const tokens = resolvedMode === "dark" ? { ...theme?.token, ...theme?.darkToken } : theme?.token;
  const tokenKey = JSON.stringify(tokens ?? {});
  const depth = (parent?.depth ?? -1) + 1;
  const layerId = React.useRef(Symbol("theme-layer")).current;
  React.useEffect(() => {
    layers.set(layerId, { depth, tokens: JSON.parse(tokenKey) });
    applyLayers();
    return () => {
      layers.delete(layerId);
      applyLayers();
    };
  }, [layerId, depth, tokenKey]);

  const value = React.useMemo(() => ({ depth, mode, resolvedMode, setMode }), [depth, mode, resolvedMode, setMode]);

  return (
    <ConfigContext.Provider value={value}>
      <TooltipProvider>
        {children}
        {(toaster ?? !parent) && <Toaster theme={resolvedMode} />}
      </TooltipProvider>
    </ConfigContext.Provider>
  );
}
