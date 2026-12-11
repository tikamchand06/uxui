import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { themeTokenNames, toCssVar } from "./provider/config-provider";

const src = join(process.cwd(), "src");
const read = (path: string) => readFileSync(join(src, path), "utf8");

const sourceFiles = [
  ...readdirSync(join(src, "components/ui"))
    .filter((f) => f.endsWith(".tsx") && !f.includes(".stories.") && !f.includes(".test."))
    .map((f) => `components/ui/${f}`),
  "components/blocks/app-sidebar.tsx",
  "lib/highlighter.tsx",
];

const palette = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const hardcoded = new RegExp(
  [
    `\\b(bg|text|border|ring|fill|stroke|from|via|to|outline|shadow|decoration|caret|accent|divide|placeholder)-(white|black|(${palette})-\\d{2,3})\\b`,
    // Raw color literals, except Recharts' default #ccc/#fff matched in attribute selectors so they can be re-themed
    `(?<!=')#[0-9a-fA-F]{3,8}\\b`,
    `\\b(rgb|rgba|hsl|hsla)\\(`,
    `oklch\\((?!from[ _])`,
    // Fixed or capped corner radii; derive them from var(--radius) instead
    `\\brounded(-[a-z]{1,2})?-\\[(min|max|\\d)`,
  ].join("|"),
);

describe("theme", () => {
  it.each(sourceFiles)("%s uses theme tokens, not hardcoded colors or radii", (file) => {
    const offenders = read(file)
      .split("\n")
      .map((line, i) => [i + 1, line.match(hardcoded)?.[0]] as const)
      .filter(([, match]) => match);
    expect(offenders).toEqual([]);
  });

  it("ConfigProvider can override every token in globals.css", () => {
    const css = read("styles/globals.css");
    const rootBlock = css.slice(css.indexOf(":root {"), css.indexOf("}", css.indexOf(":root {")));
    const defined = [...rootBlock.matchAll(/^\s+(--[a-z0-9-]+):/gm)].map((m) => m[1]);
    const exposed = themeTokenNames.filter((n) => n !== "fontSans").map(toCssVar);
    expect(exposed.sort()).toEqual(defined.sort());
  });
});
