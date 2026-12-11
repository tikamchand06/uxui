import type { ThemeConfig } from "../src/provider/config-provider";

export const brands = {
  default: { label: "Neutral", light: "", dark: "" },
  uxarmy: { label: "UXArmy", light: "#3D5AFE", dark: "#7B91FF" },
  indigo: { label: "Indigo", light: "#4f46e5", dark: "#818cf8" },
  blue: { label: "Blue", light: "#2563eb", dark: "#60a5fa" },
  teal: { label: "Teal", light: "#0f766e", dark: "#5eead4" },
  green: { label: "Green", light: "#15803d", dark: "#4ade80" },
  orange: { label: "Orange", light: "#c2410c", dark: "#fb923c" },
  rose: { label: "Rose", light: "#be123c", dark: "#fb7185" },
  violet: { label: "Violet", light: "#7c3aed", dark: "#a78bfa" },
} as const;

export const radii = { none: "0rem", small: "0.3rem", default: "0.625rem", medium: "0.75rem", large: "1rem" } as const;

export type Brand = keyof typeof brands | "custom";
export type Radius = keyof typeof radii;

// White or near-black text, whichever reads better on the given hex background
const readableOn = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.299 * r + 0.587 * g + 0.114 * b > 0.6 ? "#0a0a0a" : "#ffffff";
};

const colorTokens = (hex: string) => ({ primary: hex, primaryForeground: readableOn(hex), ring: hex });

// Storybook globals can't hold "#", so the custom color is stored as bare hex digits
export function buildTheme(brand: Brand, radius: Radius, customHex = "4f46e5"): ThemeConfig {
  const token: ThemeConfig["token"] = { radius: radii[radius] ?? radii.default };
  if (brand === "custom") return { token: { ...token, ...colorTokens(`#${customHex}`) } };
  const preset = brands[brand] ?? brands.default;
  if (!preset.light) return { token };
  return { token: { ...token, ...colorTokens(preset.light) }, darkToken: colorTokens(preset.dark) };
}
