# AGENTS.md

`@uxarmy/ui` is an antd-style React component library built from shadcn/ui and compiled into one npm package published privately to GitHub Packages. Apps install it; they never copy component source.

## Stack

- shadcn/ui, style `base-vega`: primitives are **Base UI** (`@base-ui/react`), not Radix.
- Tailwind CSS v4 (CSS-first config in `src/styles/globals.css`, no `tailwind.config`).
- Build: tsup (ESM + CJS + `.d.ts`, `"use client"` banner) and Tailwind CLI for `dist/styles.css`.
- Storybook 11 with the a11y, vitest and docs addons. Vitest 5 runs unit tests (jsdom) and every story (headless Chromium).
- npm (not pnpm). TypeScript pinned to `^6`, because TS 7 breaks tsup's dts build.

## Commands

```bash
npm run dev           # Storybook on :6006
npm run typecheck
npm test              # unit + every story, with a11y violations failing the run
npm run test:unit     # fast: jsdom only
npm run build         # dist/
npx changeset         # describe a change for the next release
```

Run `npm run typecheck` and `npm test` before calling work done.

## Layout

- `src/components/ui/*.tsx`: one component file each, plus `*.stories.tsx` next to it.
- `src/components/blocks/`: UXArmy-specific compositions of the primitives (e.g. `AppSidebar`). Add each to the theme guard in `src/theme.test.ts`.
- `src/components/brand/`: logo components. The only place fixed brand hex colors are allowed.
- `src/index.ts`: the only public API. Every new component must be exported here.
- `src/provider/config-provider.tsx`: `ConfigProvider` (mode, theme tokens, Toaster, TooltipProvider).
- `src/styles/globals.css`: all design tokens.
- `src/theme.test.ts`: guard test for theming (see below).
- `src/theme.stories.tsx`: the Theme → Customizer page in Storybook.
- `.storybook/theme.ts`: color and radius presets used by Storybook's toolbar and Customizer.

## Theming rules (enforced by `src/theme.test.ts`)

- Components use theme tokens only: `bg-primary`, `text-muted-foreground`, `border-border`, `bg-overlay`, and so on.
- Never use palette or literal colors (`bg-white`, `text-red-500`, `#fff`, `rgb()`, raw `oklch()`). `oklch(from var(--token) …)` is allowed.
- Never use fixed or capped radii (`rounded-[4px]`, `rounded-[min(...)]`). Use `rounded-sm`…`rounded-4xl` or `calc(var(--radius) * n)`. Every radius step is a multiple of `--radius`.
- To add a token:
  1. Define it in `:root` and `.dark` in `globals.css`.
  2. Map it in `@theme inline` as `--color-<name>`.
  3. Add its camelCase name to `themeTokenNames` in `config-provider.tsx`. The test fails if the list and `:root` differ.
- `toCssVar` maps camelCase to CSS variables: `primaryForeground` → `--primary-foreground`, `chart1` → `--chart-1`.
- `ConfigProvider` writes tokens as inline styles on `<html>`, so portaled overlays inherit them.
  - `darkToken` overrides `token` in dark mode.
  - Nested providers inherit the parent's mode, and the innermost provider's tokens win.
- Code highlighting uses Shiki's css-variables theme. Colors come from the `--code-*` tokens.

## Base UI conventions (differ from Radix-based shadcn docs)

- Compose triggers with `render`, not `asChild`: `<DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>`.
- `Select` needs an `items` prop (`[{ value, label }]`) for `SelectValue` to show labels.
- `ToggleGroup` values are arrays, even for single selection.
- `select.tsx` defaults `alignItemWithTrigger` to false, so the popup opens below the field like antd.

## Customized components (keep these changes when re-adding from shadcn)

- `button.tsx`: `loading` and `icon` props.
- `select.tsx`: the `alignItemWithTrigger` default above.
- `sonner.tsx`: `next-themes` removed; theme comes from `ConfigProvider`.
- `command.tsx`: the separator is a plain div, because cmdk forces `role="separator"` inside a listbox.
- `combobox.tsx` and `slider.tsx`: aria-label fixes.

## Adding a shadcn component

```bash
npx shadcn@latest add <name>
```

Then:

1. Answer **no** to overwrite prompts.
2. Replace `from "cn"` with `from "@/lib/utils"`, and uninstall the `cn` package if it was added.
3. Remove any `next-themes` usage.
4. Export the component from `src/index.ts`.
5. Write a story with realistic UXArmy content (studies, participants, recordings).

## Stories and accessibility

- `parameters.a11y.test` is `"error"`, so any axe violation fails `npm test`. Give icon-only controls and bare inputs an `aria-label`.
- Every story is wrapped in `ConfigProvider` by `.storybook/preview.tsx`, using the toolbar globals `mode`, `brand`, `radius` and `customColor`.
- Stories with `parameters.layout: "fullscreen"` skip the padded wrapper.

### Storybook 11 gotchas

- Sidebar order is `storySorts` in `.storybook/main.ts`. `options.storySort` in preview is ignored.
- `useGlobals` (from `storybook/preview-api`) only works directly inside a story's `render`. Pass its result down as props.
- Restart Storybook when a new story file's Tailwind classes don't show up.

## Known library quirks

- Recharts 3 draws nothing without a `YAxis`. Use `<YAxis hide />`.
- `toast.tsx` (Base UI toast) is not exported, because it clashes with sonner's `Toaster`/`toast`, which are the public toast API.
- `ConfigProvider` tolerates a missing `window.matchMedia` (jsdom).

## Code style

- Prefer one-line comments, in JS/TS logic only. Never put comments in CSS or JSX markup.
- Keep commit messages short. Don't commit or push unless asked.

## Releasing

Releases go through Changesets: `.github/workflows/release.yml` opens a "Version Packages" PR on main, and merging it publishes to `npm.pkg.github.com`. The `@uxarmy` scope only publishes from a repo owned by the `uxarmy` GitHub org.
